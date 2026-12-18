const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const readApiResponse = async (response) => {
    const data = await response.json();
    if (!response.ok || data.success === false) {
        throw new Error(data.message || `Request failed with status ${response.status}`);
    }
    return data;
};

// --- AI & Blogs ---
export const generateAiContent = async (prompt) => {
    const response = await fetch(`${API_BASE_URL}/api/blog/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
    });
    return readApiResponse(response);
};

export const createBlog = async ({ title, subTitle, description, category, published, image }) => {
    const blog = new FormData();
    blog.append('blog', JSON.stringify({ title, subTitle, description, category, published }));
    blog.append('image', image);

    const response = await fetch(`${API_BASE_URL}/api/blog/add`, {
        method: 'POST',
        body: blog,
    });
    return readApiResponse(response);
};

export const fetchPublishedBlogs = async () => {
    const response = await fetch(`${API_BASE_URL}/api/blog/all`);
    return readApiResponse(response);
};

export const fetchBlogById = async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/blog/${id}`);
    return readApiResponse(response);
};

export const deleteBlogById = async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/blog/delete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
    });
    return readApiResponse(response);
};

export const toggleBlogPublish = async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/blog/toggle-publish`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
    });
    return readApiResponse(response);
};

// --- Comments ---
export const addBlogComment = async ({ blog, name, content }) => {
    const response = await fetch(`${API_BASE_URL}/api/blog/add-comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ blog, name, content }),
    });
    return readApiResponse(response);
};

export const fetchBlogComments = async (blogId) => {
    const response = await fetch(`${API_BASE_URL}/api/blog/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ blogId }),
    });
    return readApiResponse(response);
};

// --- Admin ---
export const adminRegister = async ({ name, email, password }) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
    });
    return readApiResponse(response);
};

export const adminLogin = async ({ email, password }) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    });
    return readApiResponse(response);
};

export const fetchAdminDashboard = async () => {
    const response = await fetch(`${API_BASE_URL}/api/admin/dashboard`);
    return readApiResponse(response);
};

export const fetchAllBlogsAdmin = async () => {
    const response = await fetch(`${API_BASE_URL}/api/admin/blogs`);
    return readApiResponse(response);
};

export const fetchAllCommentsAdmin = async () => {
    const response = await fetch(`${API_BASE_URL}/api/admin/comments`);
    return readApiResponse(response);
};

export const approveCommentById = async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/approve-comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
    });
    return readApiResponse(response);
};

export const deleteCommentById = async (id) => {
    const response = await fetch(`${API_BASE_URL}/api/admin/delete-comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
    });
    return readApiResponse(response);
};