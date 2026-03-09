import api from './axios';

export const getProducts = async (params = {}) => {
    try {
        const response = await api.get('products/', { params });
        console.log('GET products response:', response.data);

        // Handle various API response structures
        if (Array.isArray(response.data)) return response.data;
        if (response.data?.results && Array.isArray(response.data.results)) return response.data.results;
        if (response.data?.data && Array.isArray(response.data.data)) return response.data.data;

        return [];
    } catch (error) {
        console.error('getProducts error:', error);
        return [];
    }
};

export const getProductById = async (id) => {
    const response = await api.get(`products/${id}/`);
    return response.data;
};

export const getProductsByCategory = async (slug) => {
    const response = await api.get(`products/category/${slug}/`);
    return response.data;
};

export const getFeaturedProducts = async () => {
    const response = await api.get('products/', { params: { featured: true } });
    return response.data;
};
