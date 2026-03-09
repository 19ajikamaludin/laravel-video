<?php

use App\Http\Controllers\Admin\AdminController;
use App\Http\Controllers\Customer\CustomerController;
use App\Http\Controllers\RedirectController;
use Illuminate\Support\Facades\Route;

Route::get('/', fn () => redirect('login'))->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', RedirectController::class)->name('dashboard');

    Route::prefix('admin')->name('admin.')->middleware('admin')->group(function () {
        Route::get('dashboard', [AdminController::class, 'dashboard'])->name('dashboard');
        Route::get('customers', [AdminController::class, 'customers'])->name('customers');
        Route::post('customers', [AdminController::class, 'storeCustomer'])->name('customers.store');
        Route::put('customers/{customer}', [AdminController::class, 'updateCustomer'])->name('customers.update');
        Route::delete('customers/{customer}', [AdminController::class, 'destroyCustomer'])->name('customers.destroy');
        Route::get('videos', [AdminController::class, 'videos'])->name('videos');
        Route::post('videos', [AdminController::class, 'storeVideo'])->name('videos.store');
        Route::put('videos/{video}', [AdminController::class, 'updateVideo'])->name('videos.update');
        Route::delete('videos/{video}', [AdminController::class, 'destroyVideo'])->name('videos.destroy');
        Route::get('access-requests', [AdminController::class, 'accessRequests'])->name('access-requests');
        Route::post('access-requests/{request}/approve', [AdminController::class, 'approveRequest'])->name('access-requests.approve');
        Route::post('access-requests/{request}/reject', [AdminController::class, 'rejectRequest'])->name('access-requests.reject');
        Route::get('active-access', [AdminController::class, 'activeAccess'])->name('active-access');
        Route::delete('active-access/{access}', [AdminController::class, 'revokeAccess'])->name('active-access.revoke');
    });

    Route::prefix('customer')->name('customer.')->group(function () {
        Route::get('dashboard', [CustomerController::class, 'dashboard'])->name('dashboard');
        Route::post('videos/{video}/request-access', [CustomerController::class, 'requestAccess'])->name('videos.request-access');
        Route::get('videos/{video}/watch', [CustomerController::class, 'watchVideo'])->name('videos.watch');
        Route::get('my-access', [CustomerController::class, 'myAccess'])->name('my-access');
    });
});

require __DIR__.'/settings.php';
