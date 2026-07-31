import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/Components/ui/Card';
import Button from '@/Components/ui/Button';
import Badge from '@/Components/ui/Badge';
import Input from '@/Components/ui/Input';
import Label from '@/Components/ui/Label';
import InputError from '@/Components/InputError';
import Pagination from '@/Components/ui/Pagination';
import ConfirmDialog from '@/Components/ui/ConfirmDialog';
import { formatDate, getStatusBadgeClass } from '@/lib/utils';
import { useState } from 'react';

export default function Index({ reviews }) {
    const [replyingTo, setReplyingTo] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

    const { data: replyData, setData: setReplyData, post: postReply, processing: replyProcessing, errors: replyErrors, reset: resetReply } = useForm({ reply: '' });

    const handleApprove = (id) => {
        router.post(route('reviews.approve', id));
    };

    const handleReject = (id) => {
        router.post(route('reviews.reject', id));
    };

    const handleReply = (id) => {
        postReply(route('reviews.reply', id), {
            onSuccess: () => { resetReply(); setReplyingTo(null); },
        });
    };

    const handleDelete = () => {
        router.delete(route('reviews.destroy', deletingId), {
            onSuccess: () => setDeletingId(null),
        });
    };

    const renderStars = (rating) => {
        return (
            <div className="flex gap-0.5 text-yellow-400">
                {[1, 2, 3, 4, 5].map((i) => (
                    <span key={i} className="text-lg">{i <= rating ? '★' : '☆'}</span>
                ))}
            </div>
        );
    };

    const statusVariant = (status) => {
        if (status === 'approved') return 'success';
        if (status === 'rejected') return 'danger';
        return 'warning';
    };

    return (
        <AuthenticatedLayout>
            <Head title="Reviews" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Guest Reviews</h1>
                </div>

                <div className="space-y-4">
                    {reviews.data.length === 0 ? (
                        <Card>
                            <CardContent className="py-12 text-center text-gray-500">
                                No reviews found.
                            </CardContent>
                        </Card>
                    ) : (
                        reviews.data.map((review) => (
                            <Card key={review.id}>
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-3">
                                                <CardTitle className="text-lg">
                                                    {review.guest?.name || 'Anonymous'}
                                                </CardTitle>
                                                <Badge variant={statusVariant(review.status)}>
                                                    {review.status}
                                                </Badge>
                                            </div>
                                            {renderStars(review.rating)}
                                        </div>
                                        <span className="text-sm text-gray-500">
                                            {formatDate(review.created_at)}
                                        </span>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-gray-700">{review.comment}</p>
                                    {review.reply && (
                                        <div className="mt-4 rounded-lg bg-gray-50 p-3 border-l-4 border-blue-500">
                                            <p className="text-sm font-medium text-gray-600">Reply:</p>
                                            <p className="text-gray-700 mt-1">{review.reply}</p>
                                        </div>
                                    )}
                                </CardContent>
                                <CardFooter>
                                    <div className="flex flex-wrap gap-2">
                                        {review.status !== 'approved' && (
                                            <Button size="sm" variant="success" onClick={() => handleApprove(review.id)}>
                                                Approve
                                            </Button>
                                        )}
                                        {review.status !== 'rejected' && (
                                            <Button size="sm" variant="danger" onClick={() => handleReject(review.id)}>
                                                Reject
                                            </Button>
                                        )}
                                        <Button
                                            size="sm"
                                            variant="secondary"
                                            onClick={() => setReplyingTo(replyingTo === review.id ? null : review.id)}
                                        >
                                            Reply
                                        </Button>
                                        <Button size="sm" variant="danger" onClick={() => setDeletingId(review.id)}>
                                            Delete
                                        </Button>
                                    </div>
                                </CardFooter>
                                {replyingTo === review.id && (
                                    <div className="px-6 pb-6">
                                        <form onSubmit={(e) => { e.preventDefault(); handleReply(review.id); }} className="space-y-3">
                                            <Label>Reply</Label>
                                            <textarea
                                                className="w-full rounded-md border border-gray-300 p-2 text-sm"
                                                rows={3}
                                                value={replyData.reply}
                                                onChange={(e) => setReplyData('reply', e.target.value)}
                                                placeholder="Write your reply..."
                                            />
                                            <InputError message={replyErrors.reply} />
                                            <div className="flex gap-2">
                                                <Button type="submit" size="sm" disabled={replyProcessing}>Submit Reply</Button>
                                                <Button type="button" size="sm" variant="secondary" onClick={() => { setReplyingTo(null); resetReply(); }}>Cancel</Button>
                                            </div>
                                        </form>
                                    </div>
                                )}
                            </Card>
                        ))
                    )}
                </div>

                <Pagination links={reviews.links} />
            </div>

            <ConfirmDialog
                isOpen={!!deletingId}
                onClose={() => setDeletingId(null)}
                onConfirm={handleDelete}
                title="Delete Review"
                message="Are you sure you want to delete this review? This action cannot be undone."
                confirmText="Delete"
                variant="danger"
            />
        </AuthenticatedLayout>
    );
}
