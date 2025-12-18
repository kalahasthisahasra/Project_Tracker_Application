import { LightningElement, api, wire } from 'lwc';
import getProjects from '@salesforce/apex/ProjectController.getProjects';

export default class ProjectDetails extends LightningElement {
    @api projectId;
    projectsData;

    @wire(getProjects)
    wiredProjects({ data, error }) {
        if (data) {
            this.projectsData = data;
            console.log('Projects fetched in ProjectDetails:', this.projectsData);
        } else if (error) {
            console.error('Error fetching projects in ProjectDetails:', JSON.stringify(error));
        }
    }

    get project() {
        if (this.projectsData && this.projectId) {
            const selectedProject = this.projectsData.find(p => p.Id === this.projectId);
            console.log('Selected project for details:', selectedProject);
            return selectedProject;
        }
        return null;
    }

    handleEdit() {
        const projectToEdit = this.project;
        if (projectToEdit) {
            console.log('Editing project:', projectToEdit);
            this.dispatchEvent(new CustomEvent('editproject', { 
                detail: { selectedProjectRecord: projectToEdit } 
            }));
        } else {
            console.warn('No project selected to edit');
        }
    }
}