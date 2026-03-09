<?php

namespace App\Http\Controllers\Customer;

use App\Http\Controllers\Controller;
use App\Models\Video;
use App\Models\VideoAccess;
use App\Models\VideoAccessRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CustomerController extends Controller
{
    public function dashboard()
    {
        $userId = Auth::id();
        $videos = Video::all();
        $myAccessRequests = VideoAccessRequest::with('video')
            ->where('user_id', $userId)
            ->orderBy('created_at', 'desc')
            ->get();

        $myAccesses = VideoAccess::with('video')
            ->where('user_id', $userId)
            ->where('expires_at', '>', now())
            ->get();

        return inertia('customer/Dashboard', [
            'videos' => $videos,
            'myAccessRequests' => $myAccessRequests,
            'myAccesses' => $myAccesses,
        ]);
    }

    public function requestAccess(Request $request, Video $video)
    {
        $userId = Auth::id();

        $existingRequest = VideoAccessRequest::where('user_id', $userId)
            ->where('video_id', $video->id)
            ->where('status', 'pending')
            ->first();

        if ($existingRequest) {
            return back()->with('error', 'You already have a pending request for this video');
        }

        $existingAccess = VideoAccess::where('user_id', $userId)
            ->where('video_id', $video->id)
            ->where('expires_at', '>', now())
            ->first();

        if ($existingAccess) {
            return back()->with('error', 'You already have active access to this video');
        }

        VideoAccessRequest::create([
            'user_id' => $userId,
            'video_id' => $video->id,
            'status' => 'pending',
        ]);

        return back()->with('success', 'Access request submitted successfully');
    }

    public function watchVideo(Video $video)
    {
        $userId = Auth::id();
        $access = VideoAccess::where('user_id', $userId)
            ->where('video_id', $video->id)
            ->where('expires_at', '>', now())
            ->first();

        if (! $access) {
            return redirect()->route('customer.dashboard')->with('error', 'You do not have access to watch this video');
        }

        $remainingTime = now()->diffInMinutes($access->expires_at);

        return inertia('customer/Watch', [
            'video' => $video,
            'expiresAt' => $access->expires_at,
            'remainingMinutes' => $remainingTime,
        ]);
    }

    public function myAccess()
    {
        $userId = Auth::id();
        $accesses = VideoAccess::with('video')
            ->where('user_id', $userId)
            ->orderBy('expires_at', 'desc')
            ->paginate(10);

        return inertia('customer/MyAccess', [
            'accesses' => $accesses,
        ]);
    }
}
