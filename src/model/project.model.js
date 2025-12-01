// import { PrismaClient } from '@prisma/client';
import pool from "../config/database.js";


// const prisma = new PrismaClient();

export const getProjects = async () => {
    const [rows] = await pool.query(`
            select * from projects;
    `);

    console.log(rows);
    
    
    return rows;
}

export const getProject = async ( id ) => {
    const [rows] = await pool.query(`
            select * from projects
            where id = "${id}";
    `);

    console.log(rows[0]);
    
    
    return rows[0];
}

export const createProject = async ( projectInfo ) => {

    const {name, description, start_date, end_date, status, leader, document} = projectInfo;
    console.log(projectInfo);

    const result = await pool.query(`
            INSERT INTO projects(name, description, start_date, end_date, status, leader, document)
            VALUES("${name}","${description}","${start_date}","${end_date}","${status}","${leader}","${document}");
    `);

    console.log(result, "RREsults");
    
    
    return result;
}

export const updateProject = async (id, projectInfo ) => {

    const {field, value} = projectInfo;
    console.log(projectInfo);

    const result = await pool.query(`
           UPDATE projects
           SET ${field} = "${value}"
           WHERE id = ${id};
    `);

    console.log(result, "RREsults");
    
    
    return result;
}

export const deleteProject = async (id ) => {
    console.log(id);
    
    const result = await pool.query(`
           DELETE FROM projects
           WHERE id = "${id}";
    `);

    console.log(result, "RREsults");
    
    
    return result;
}