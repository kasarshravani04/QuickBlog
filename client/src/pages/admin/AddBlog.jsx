// import { useEffect, useState, useRef } from 'react';
// import { assets, blogCategories } from '../../assets/assets.js';
// import Quill from 'quill';
// import { generateAiContent, createBlog } from '../../services/apiService';

// const AddBlog = () => {

//     const editorRef = useRef(null);
//     const quillRef = useRef(null);

//     const [image, setImage] = useState(null);
//     const [title, setTitle] = useState('');
//     const [subTitle, setSubTitle] = useState('');
//     const [category, setCategory] = useState('Startup');
//     const [isPublished, setIsPublished] = useState(false);
//     const [generating, setGenerating] = useState(false);
//     const [submitting, setSubmitting] = useState(false);
//     const [error, setError] = useState('');
//     const [success, setSuccess] = useState('');

//     const generateContent = async () => {
//         if (!title.trim()) {
//             setError('Enter a blog title first — the AI needs something to write about.');
//             return;
//         }

//         setGenerating(true);
//         setError('');

//         try {
//             const data = await generateAiContent(title);
//             quillRef.current.clipboard.dangerouslyPasteHTML(data.content);
//         } catch (err) {
//             console.error('AI generation failed:', err);
//             setError('Failed to generate content. Please try again.');
//         } finally {
//             setGenerating(false);
//         }
//     };

//     const onSubmitHandler = async (e) => {
//         e.preventDefault();

//         const content = quillRef.current.root.innerHTML;

//         if (!image) {
//             setError('Please upload a thumbnail image.');
//             return;
//         }

//         if (!title.trim() || quillRef.current.getText().trim().length === 0) {
//             setError('Title and description are both required.');
//             return;
//         }

//         if (!category) {
//             setError('Please select a category.');
//             return;
//         }

//         setSubmitting(true);
//         setError('');
//         setSuccess('');

//         try {
//             await createBlog({
//                 title,
//                 subTitle,
//                 description: content,
//                 category,
//                 published: isPublished,
//                 image,
//             });
//             setSuccess('Blog published successfully!');
//             setTitle('');
//             setSubTitle('');
//             setCategory('Startup');
//             setImage(null);
//             setIsPublished(false);
//             quillRef.current.setText('');
//         } catch (err) {
//             console.error('Publish failed:', err);
//             setError('Failed to publish blog. Please try again.');
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     useEffect(() => {
//         if (!quillRef.current && editorRef.current) {
//             quillRef.current = new Quill(editorRef.current, { theme: 'snow' });
//         }
//     }, []);

//     return (
//         <form onSubmit={onSubmitHandler}
//               className='flex-1 bg-blue-50/50 text-gray-600 h-full overflow-scroll'>
//             <div className='bg-white w-full max-w-3xl p-4 md:p-10 sm:m-10 shadow rounded'>
//                 <p>Upload thumbnail</p>
//                 <label htmlFor='image'>
//                     <img src={!image ? assets.upload_area : URL.createObjectURL(image)}
//                          alt='uploadicon'
//                          className='mt-2 h-16 rounded cursor-pointer' />
//                     <input onChange={(e) => setImage(e.target.files[0])}
//                            type='file' id='image' hidden />
//                 </label>

//                 <p className='mt-4'>Blog Title</p>
//                 <input type='text' placeholder='Type here' required
//                        className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded'
//                        onChange={e => setTitle(e.target.value)}
//                        value={title} />

//                 <p className='mt-4'>Sub Title</p>
//                 <input type='text' placeholder='Type here' required
//                        className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded'
//                        onChange={e => setSubTitle(e.target.value)}
//                        value={subTitle} />

//                 <p className='mt-4'>Blog Description</p>
//                 <div className='max-w-lg h-74 pb-16 sm:pb-10 pt-2 relative'>
//                     <div ref={editorRef}></div>
//                     <button type='button' onClick={generateContent} disabled={generating}
//                             className='absolute bottom-1 right-2 ml-2 text-xs text-white bg-black/70
//               px-4 py-1.5 rounded hover:underline cursor-pointer disabled:opacity-50'>
//                         {generating ? 'Generating...' : 'Generate with AI'}
//                     </button>
//                 </div>

//                 <p className='mt-4'>Blog Category</p>
//                 <select onChange={e => setCategory(e.target.value)} value={category}
//                         name='category' className='mt-2 px-3 py-2 border text-gray-500
//             border-gray-300 outline-none rounded'>
//                     <option value="">Select Category</option>
//                     {blogCategories.map((item, index) => (
//                         <option key={index} value={item}>{item}</option>
//                     ))}
//                 </select>

//                 <div className='flex gap-2 mt-4'>
//                     <p>Publish Now</p>
//                     <input type='checkbox' className='scale-125 cursor-pointer'
//                            checked={isPublished} onChange={e => setIsPublished(e.target.checked)} />
//                 </div>

//                 {error && <p className='text-red-500 mt-4'>{error}</p>}
//                 {success && <p className='text-green-600 mt-4'>{success}</p>}

//                 <button type='submit' disabled={submitting}
//                         className='mt-8 w-40 h-10 bg-primary text-white rounded cursor-pointer text-sm disabled:opacity-50'>
//                     {submitting ? 'Adding...' : 'Add Blog'}
//                 </button>
//             </div>
//         </form>
//     );
// };

// export default AddBlog;

import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { assets, blogCategories } from '../../assets/assets.js';
import Quill from 'quill';
import { generateAiContent, createBlog } from '../../services/apiService';

const AddBlog = () => {
    const navigate = useNavigate();
    const editorRef = useRef(null);
    const quillRef = useRef(null);

    const [image, setImage] = useState(null);
    const [title, setTitle] = useState('');
    const [subTitle, setSubTitle] = useState('');
    const [category, setCategory] = useState('Startup');
    const [isPublished, setIsPublished] = useState(false);
    const [generating, setGenerating] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    const generateContent = async () => {
        if (!title.trim()) {
            setError('Enter a blog title first — the AI needs something to write about.');
            return;
        }

        setGenerating(true);
        setError('');

        try {
            const data = await generateAiContent(title);
            quillRef.current.clipboard.dangerouslyPasteHTML(data.content);
        } catch (err) {
            console.error('AI generation failed:', err);
            setError('Failed to generate content. Please try again.');
        } finally {
            setGenerating(false);
        }
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        const content = quillRef.current.root.innerHTML;

        if (!image) {
            setError('Please upload a thumbnail image.');
            return;
        }

        if (!title.trim() || quillRef.current.getText().trim().length === 0) {
            setError('Title and description are both required.');
            return;
        }

        if (!category) {
            setError('Please select a category.');
            return;
        }

        setSubmitting(true);
        setError('');

        try {
            await createBlog({
                title,
                subTitle,
                description: content,
                category,
                published: isPublished,
                image,
            });
            navigate('/admin/dashboard');
        } catch (err) {
            console.error('Publish failed:', err);
            setError('Failed to publish blog. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    useEffect(() => {
        if (!quillRef.current && editorRef.current) {
            quillRef.current = new Quill(editorRef.current, { theme: 'snow' });
        }
    }, []);

    return (
        <form
            onSubmit={onSubmitHandler}
            className='flex-1 bg-blue-50/50 text-gray-600 h-full overflow-scroll'
        >
            <div className='bg-white w-full max-w-3xl p-4 md:p-10 sm:m-10 shadow rounded'>
                <p>Upload thumbnail</p>
                <label htmlFor='image'>
                    <img
                        src={!image ? assets.upload_area : URL.createObjectURL(image)}
                        alt='uploadicon'
                        className='mt-2 h-16 rounded cursor-pointer'
                    />
                    <input
                        onChange={(e) => setImage(e.target.files[0])}
                        type='file'
                        id='image'
                        hidden
                    />
                </label>

                <p className='mt-4'>Blog Title</p>
                <input
                    type='text'
                    placeholder='Type here'
                    required
                    className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded'
                    onChange={(e) => setTitle(e.target.value)}
                    value={title}
                />

                <p className='mt-4'>Sub Title</p>
                <input
                    type='text'
                    placeholder='Type here'
                    required
                    className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded'
                    onChange={(e) => setSubTitle(e.target.value)}
                    value={subTitle}
                />

                <p className='mt-4'>Blog Description</p>
                <div className='max-w-lg h-74 pb-16 sm:pb-10 pt-2 relative'>
                    <div ref={editorRef}></div>
                    <button
                        type='button'
                        onClick={generateContent}
                        disabled={generating}
                        className='absolute bottom-1 right-2 ml-2 text-xs text-white bg-black/70 px-4 py-1.5 rounded hover:underline cursor-pointer disabled:opacity-50'
                    >
                        {generating ? 'Generating...' : 'Generate with AI'}
                    </button>
                </div>

                <p className='mt-4'>Blog Category</p>
                <select
                    onChange={(e) => setCategory(e.target.value)}
                    value={category}
                    name='category'
                    className='mt-2 px-3 py-2 border text-gray-500 border-gray-300 outline-none rounded'
                >
                    <option value="">Select Category</option>
                    {blogCategories.map((item, index) => (
                        <option key={index} value={item}>
                            {item}
                        </option>
                    ))}
                </select>

                <div className='flex gap-2 mt-4'>
                    <p>Publish Now</p>
                    <input
                        type='checkbox'
                        className='scale-125 cursor-pointer'
                        checked={isPublished}
                        onChange={(e) => setIsPublished(e.target.checked)}
                    />
                </div>

                {error && <p className='text-red-500 mt-4'>{error}</p>}

                <button
                    type='submit'
                    disabled={submitting}
                    className='mt-8 w-40 h-10 bg-primary text-white rounded cursor-pointer text-sm disabled:opacity-50'
                >
                    {submitting ? 'Adding...' : 'Add Blog'}
                </button>
            </div>
        </form>
    );
};

export default AddBlog;