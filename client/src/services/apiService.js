const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

const readApiResponse = async (response) => {
    const data = await response.json();

    if (!response.ok || data.success === false) {
        throw new Error(data.message || `Request failed with status ${response.status}`);
    }

    return data;
};

export const generateAiContent = async (prompt) => {
    const response = await fetch(`${API_BASE_URL}/api/ai/generate`, {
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
