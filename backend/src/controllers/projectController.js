import * as projectService from '../services/projectService.js'

export async function listProjects(req, res) {
    res.json(await projectService.findAll())
}

export async function getProject(req, res) {
    res.json(await projectService.findById(Number(req.params.id)))
}