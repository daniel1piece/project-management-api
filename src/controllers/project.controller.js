import * as Project from '../model/project.model.js';

export const getProjects = async (req, res) => {
    try {
        const projects = await Project.getProjects();
        res.status(200).json({
            message:"All projects were retrieved successfully.",
            data: projects
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error
        });
    }
};

export const getProject = async (req, res) => {
    try {
        const project = await Project.getProject(req.params.id);

        if (!project) return  res.status(200).json({message:"Not project found on the system"})

        res.status(200).json({
            message:"Project was retrieved successfully.",
            data: project
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error
        });
    }
};

export const createProject = async (req, res) => {
    try {
        const project = await Project.createProject(req.body);

        res.status(201).json({
            message:"Project was created successfully.",
            data: project
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error
        });
    }
};

export const updateProject = async (req, res) => {
    try {
        const project = await Project.updateProject(req.params.id, req.body);

        res.status(201).json({
            message:"Project was updated successfully.",
            data: project
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error
        });
    }
};

export const deleteProject = async (req, res) => {
    try {
        const project = await Project.deleteProject(req.params.id);

        res.status(200).json({
            message:"Project was remove successfully.",
            data: project
        })
    } catch (error) {
        res.status(500).json({
            message: "Internal server error",
            error
        });
    }
};