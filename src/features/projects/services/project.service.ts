import * as projectRepository from "@/features/projects/repositories/project.repository";
import {
  projectCreateSchema,
  projectSlugSchema,
  projectUpdateSchema,
} from "@/features/projects/schemas/project.schema";
import type {
  CreateProjectInput,
  UpdateProjectInput,
} from "@/features/projects/types/project";

export function getProjects() {
  return projectRepository.getProjects();
}

export function getPublishedProjects() {
  return projectRepository.getPublishedProjects();
}

export function getProjectBySlug(slug: string) {
  return projectRepository.getProjectBySlug(projectSlugSchema.parse(slug));
}

export function getPublishedProjectBySlug(slug: string) {
  return projectRepository.getPublishedProjectBySlug(projectSlugSchema.parse(slug));
}

export function getRelatedPublishedProjects(projectId: string, technologies: string[]) {
  return projectRepository.getRelatedPublishedProjects(projectId, technologies);
}

export function createProject(input: CreateProjectInput) {
  const data = projectCreateSchema.parse(input);
  return projectRepository.createProject(data);
}

export function updateProject(id: string, input: UpdateProjectInput) {
  const projectId = id.trim();

  if (!projectId) {
    throw new Error("A project ID is required.");
  }

  const data = projectUpdateSchema.parse(input);
  return projectRepository.updateProject(projectId, data);
}

export function deleteProject(id: string) {
  const projectId = id.trim();

  if (!projectId) {
    throw new Error("A project ID is required.");
  }

  return projectRepository.deleteProject(projectId);
}
