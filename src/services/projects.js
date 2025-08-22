import api from './api';

export const getProjects = () => {
    return api.get('/projects/');
};

export const getProject = (id) => {
    return api.get(`/projects/${id}/`);
};