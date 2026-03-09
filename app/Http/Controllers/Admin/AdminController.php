<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Models\Video;
use App\Models\VideoAccess;
use App\Models\VideoAccessRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class AdminController extends Controller
{
    public function dashboard()
    {
        $stats = [
            'totalCustomers' => User::where('role', 'customer')->count(),
            'totalVideos' => Video::count(),
            'pendingRequests' => VideoAccessRequest::where('status', 'pending')->count(),
            'activeAccess' => VideoAccess::where('expires_at', '>', now())->count(),
        ];

        return inertia('admin/Dashboard', [
            'stats' => $stats,
        ]);
    }

    public function customers()
    {
        $customers = User::where('role', 'customer')->paginate(10);

        return inertia('admin/Customers', [
            'customers' => $customers,
        ]);
    }

    public function storeCustomer(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
        ]);

        User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']),
            'role' => 'customer',
        ]);

        return redirect()->route('admin.customers')->with('success', 'Customer created successfully');
    }

    public function updateCustomer(Request $request, User $customer)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => ['required', 'email', Rule::unique('users')->ignore($customer->id)],
        ]);

        $customer->update($validated);

        if ($request->filled('password')) {
            $customer->update(['password' => Hash::make($request->password)]);
        }

        return redirect()->route('admin.customers')->with('success', 'Customer updated successfully');
    }

    public function destroyCustomer(User $customer)
    {
        $customer->delete();

        return redirect()->route('admin.customers')->with('success', 'Customer deleted successfully');
    }

    public function videos()
    {
        $videos = Video::paginate(10);

        return inertia('admin/Videos', [
            'videos' => $videos,
        ]);
    }

    public function storeVideo(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'video_url' => 'required|url',
            'thumbnail' => 'nullable|url',
        ]);

        Video::create($validated);

        return redirect()->route('admin.videos')->with('success', 'Video created successfully');
    }

    public function updateVideo(Request $request, Video $video)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'video_url' => 'required|url',
            'thumbnail' => 'nullable|url',
        ]);

        $video->update($validated);

        return redirect()->route('admin.videos')->with('success', 'Video updated successfully');
    }

    public function destroyVideo(Video $video)
    {
        $video->delete();

        return redirect()->route('admin.videos')->with('success', 'Video deleted successfully');
    }

    public function accessRequests()
    {
        $requests = VideoAccessRequest::with(['user', 'video'])
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return inertia('admin/AccessRequests', [
            'requests' => $requests,
        ]);
    }

    public function approveRequest(VideoAccessRequest $request)
    {
        $validated = request()->validate([
            'duration_hours' => 'required|integer|min:1',
        ]);

        $videoAccess = VideoAccess::create([
            'user_id' => $request->user_id,
            'video_id' => $request->video_id,
            'granted_at' => now(),
            'expires_at' => now()->addHours($validated['duration_hours']),
        ]);

        $request->update(['status' => 'approved']);

        return redirect()->route('admin.access-requests')->with('success', 'Access granted for '.$validated['duration_hours'].' hours');
    }

    public function rejectRequest(VideoAccessRequest $request)
    {
        $request->update(['status' => 'rejected']);

        return redirect()->route('admin.access-requests')->with('success', 'Request rejected');
    }

    public function activeAccess()
    {
        $accesses = VideoAccess::with(['user', 'video'])
            ->orderBy('expires_at', 'desc')
            ->paginate(10);

        return inertia('admin/ActiveAccess', [
            'accesses' => $accesses,
        ]);
    }

    public function revokeAccess(VideoAccess $access)
    {
        $access->delete();

        return redirect()->route('admin.active-access')->with('success', 'Access revoked successfully');
    }
}
