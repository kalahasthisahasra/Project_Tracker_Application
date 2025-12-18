import { LightningElement, wire, track, api } from 'lwc';
import { refreshApex } from '@salesforce/apex';
import getProjects from '@salesforce/apex/ProjectController.getProjects';

export default class ProjectList extends LightningElement {
    @track projects;
    wiredResult; 

    @wire(getProjects)
    wiredProjects(result) {
        this.wiredResult = result;
        const { data, error } = result;

        if (data) {
            this.projects = data;
            console.log('Projects fetched:', this.projects);
        } else if (error) {
            console.error('Error fetching projects:', error);
        }
    }

    handleSelect(event) {
        const projectId = event.currentTarget.dataset.id;
        console.log('Project selected:', projectId);

        this.dispatchEvent(
            new CustomEvent('projectselect', {
                detail: { projectId }
            })
        );
    }

    handleAddClick() {
        console.log('Add Project button clicked');
        this.dispatchEvent(new CustomEvent('addproject'));
    }

    @api
    async refresh() {
        console.log('Refreshing project list...');
        if (this.wiredResult) {
            try {
                await refreshApex(this.wiredResult);
                console.log('Project list refreshed');
            } catch (error) {
                console.error('Error refreshing project list:', error);
            }
        } else {
            console.warn('No wiredResult to refresh');
        }
    }
}