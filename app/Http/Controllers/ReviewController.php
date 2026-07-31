<?php

namespace App\Http\Controllers;

use App\Models\Review;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReviewController extends Controller
{
    public function index(Request $request)
    {
        $query = Review::with('guest')
            ->where('hotel_id', session('hotel_id'));

        if ($request->rating) {
            $query->where('rating', $request->rating);
        }
        if ($request->source) {
            $query->where('source', $request->source);
        }
        if ($request->has('published')) {
            $query->where('is_published', $request->boolean('published'));
        }

        $reviews = $query->latest()->paginate(20);

        return Inertia::render('Reviews/Index', ['reviews' => $reviews]);
    }

    public function approve(Review $review)
    {
        $review->update(['is_published' => true]);

        return redirect()->back()->with('success', 'Review approved and published.');
    }

    public function reject(Review $review)
    {
        $review->update(['is_published' => false]);

        return redirect()->back()->with('success', 'Review rejected.');
    }

    public function reply(Request $request, Review $review)
    {
        $validated = $request->validate([
            'response' => 'required|string',
        ]);

        $review->update([
            'response' => $validated['response'],
            'responded_by' => auth()->id(),
            'responded_at' => now(),
        ]);

        return redirect()->back()->with('success', 'Reply sent.');
    }

    public function destroy(Review $review)
    {
        $review->delete();

        return redirect()->back()->with('success', 'Review deleted.');
    }
}
