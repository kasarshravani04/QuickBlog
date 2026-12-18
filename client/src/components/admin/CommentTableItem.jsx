import { assets } from '../../assets/assets.js';
import { approveCommentById, deleteCommentById } from '../../services/apiService';

const CommentTableItem = ({ comment, fetchComments }) => {
    const { blog, createdAt, _id, name, content, isApproved } = comment;
    const BlogDate = new Date(createdAt);

    const handleApprove = async () => {
        try {
            await approveCommentById(_id);
            fetchComments();
        } catch (err) {
            console.error('Failed to approve comment:', err);
        }
    };

    const handleDelete = async () => {
        const confirmDelete = window.confirm('Are you sure you want to delete this comment?');
        if (!confirmDelete) return;

        try {
            await deleteCommentById(_id);
            fetchComments();
        } catch (err) {
            console.error('Failed to delete comment:', err);
        }
    };

    return (
        <tr className='border-y border-gray-300'>
            <td className='px-6 py-4'>
                <b className='font-medium text-gray-600'>Blog</b> : {blog?.title}
                <br />
                <br />
                <b className='font-medium text-gray-600'>Name</b> : {name}
                <br />
                <b className='font-medium text-gray-600'>Comment</b> : {content}
            </td>
            <td className='px-6 py-4 max-sm:hidden'>
                {BlogDate.toLocaleDateString()}
            </td>
            <td className='px-6 py-4'>
                <div className='inline-flex items-center gap-4'>
                    {!isApproved ? (
                        <img
                            onClick={handleApprove}
                            src={assets.tick_icon}
                            alt='approve'
                            className='w-5 hover:scale-110 transition-all cursor-pointer'
                        />
                    ) : (
                        <p className='text-xs border border-green-600 bg-green-100 text-green-600 rounded-full px-3 py-1'>
                            Approved
                        </p>
                    )}
                    <img
                        onClick={handleDelete}
                        src={assets.bin_icon}
                        alt='delete'
                        className='w-5 hover:scale-110 transition-all cursor-pointer'
                    />
                </div>
            </td>
        </tr>
    );
};

export default CommentTableItem;