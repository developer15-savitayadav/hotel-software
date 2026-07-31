import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import UserDashboardLayout from '@/Layouts/UserDashboardLayout';
import { Card, CardContent } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import EmptyState from '@/Components/ui/EmptyState';
import { formatCurrency } from '@/lib/utils';

function HeartIcon({ filled }) {
    return (
        <svg className={`h-5 w-5 ${filled ? 'text-red-500 fill-red-500' : 'text-gray-400'}`} viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
    );
}

function StarRating({ rating }) {
    const full = Math.floor(rating);
    const half = rating - full >= 0.5;
    const empty = 5 - full - (half ? 1 : 0);

    return (
        <div className="flex items-center gap-0.5">
            {[...Array(full)].map((_, i) => (
                <svg key={`full-${i}`} className="h-4 w-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
            {half && (
                <svg className="h-4 w-4 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                    <defs>
                        <linearGradient id="halfStar">
                            <stop offset="50%" stopColor="currentColor" />
                            <stop offset="50%" stopColor="#D1D5DB" />
                        </linearGradient>
                    </defs>
                    <path fill="url(#halfStar)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            )}
            {[...Array(empty)].map((_, i) => (
                <svg key={`empty-${i}`} className="h-4 w-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ))}
            <span className="ml-1 text-xs font-medium text-gray-500">{rating.toFixed(1)}</span>
        </div>
    );
}

function WishlistCard({ item, onRemove }) {
    const hotel = item.hotel || item.room?.hotel || {};
    const roomType = item.room?.roomType || {};
    const imageUrl = hotel.images?.[0]?.url || roomType.images?.[0]?.url || 'https://placehold.co/400x300/1e3a5f/ffffff?text=Luxury+Hotel';
    const price = item.price || roomType.price_per_night || 0;
    const rating = hotel.rating || roomType.rating || 4.5;

    return (
        <div className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-lg hover:border-gray-300">
            <div className="relative h-48 overflow-hidden bg-gray-200">
                <img
                    src={imageUrl}
                    alt={hotel.name || roomType.name || 'Hotel'}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <button
                    onClick={() => onRemove(item.id)}
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 backdrop-blur-sm text-red-500 hover:bg-white hover:text-red-600 transition-all shadow-sm"
                    title="Remove from wishlist"
                >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
                <Badge variant="purple" className="absolute left-3 bottom-3">
                    <HeartIcon filled />
                    <span className="ml-1">Saved</span>
                </Badge>
            </div>

            <div className="p-4 space-y-3">
                <div>
                    <h3 className="font-semibold text-gray-900 truncate">{hotel.name || roomType.name || 'Luxury Hotel'}</h3>
                    <p className="mt-0.5 text-xs text-gray-500 truncate">
                        {hotel.city || hotel.address || 'Prime Location'}
                        {hotel.country ? `, ${hotel.country}` : ''}
                    </p>
                </div>

                <StarRating rating={Number(rating)} />

                <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <div>
                        <p className="text-lg font-bold text-gray-900">{formatCurrency(price)}</p>
                        <p className="text-xs text-gray-500">per night</p>
                    </div>
                    <Link href={route('public.rooms')}>
                        <Button variant="primary" size="sm">
                            Book Now
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default function Wishlist({ items }) {
    const [wishlistItems, setWishlistItems] = useState(items || []);

    const handleRemove = (id) => {
        setWishlistItems((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <UserDashboardLayout>
            <Head title="My Wishlist" />

            <div className="space-y-6">
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-rose-500 to-terracotta p-6 text-white shadow-xl">
                    <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
                    <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-white/5" />
                    <div className="relative">
                        <div className="flex items-center gap-3">
                            <HeartIcon filled />
                            <h1 className="text-2xl font-bold">My Wishlist</h1>
                        </div>
                        <p className="mt-1 text-rose-200">
                            {wishlistItems.length > 0
                                ? `You have ${wishlistItems.length} saved ${wishlistItems.length === 1 ? 'property' : 'properties'}`
                                : 'Save your favorite hotels and rooms for a quick booking later'}
                        </p>
                    </div>
                </div>

                {wishlistItems.length === 0 ? (
                    <Card>
                        <CardContent>
                            <EmptyState
                                title="Your wishlist is empty"
                                description="Browse our collection of luxury hotels and save your favorites for a quick booking later."
                                action="Browse Hotels"
                                onAction={() => router.get(route('public.rooms'))}
                                icon={
                                    <svg fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                                    </svg>
                                }
                            />
                        </CardContent>
                    </Card>
                ) : (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {wishlistItems.map((item) => (
                                <WishlistCard key={item.id} item={item} onRemove={handleRemove} />
                            ))}
                        </div>

                        <div className="text-center">
                            <Link href={route('public.rooms')}>
                                <Button variant="secondary">
                                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                    </svg>
                                    Browse More Hotels
                                </Button>
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </UserDashboardLayout>
    );
}
