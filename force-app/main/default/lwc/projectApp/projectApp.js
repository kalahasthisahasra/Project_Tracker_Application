import { LightningElement, track } from 'lwc';

export default class ProjectApp extends LightningElement {
    @track selectedProjectId;
    @track selectedProjectRecordForEdit;
    @track isFormOpen = false;
    @track modalTitle = 'Add Project';

    handleProjectSelect(event) {
        this.selectedProjectId = event.detail.projectId;
        console.log('Project selected:', this.selectedProjectId);
    }

    connectedCallback(){
            console.log("projectApp - connectedCallback called");
        }
        renderedCallback(){
            console.log("projectApp - renderedCallback called");
        }
        disconnectedCallback(){
            console.log("projectApp - disconnectedCallback called");
        }
        errorCallback(error){
            console.log("projectApp - errorCallback called -> " +error);
        }

    handleAddProject() {
        this.modalTitle = 'Add Project';
        this.selectedProjectRecordForEdit = null;
        this.isFormOpen = true;
        console.log('Opening Add Project form');

        requestAnimationFrame(() => {
            const form = this.template.querySelector('c-project-form');
            if (form) {
                form.clearForm();
                console.log('Project form cleared for new entry');
            } else {
                console.warn('Project form component not found!');
            }
        });
    }

    handleEditProject(event) {
        this.modalTitle = 'Edit Project';
        this.isFormOpen = true;
        this.selectedProjectRecordForEdit = event.detail.selectedProjectRecord;
        console.log('Editing project:', this.selectedProjectRecordForEdit);
    }

    closeForm() {
        console.log('Closing form');
        this.isFormOpen = false;
        this.selectedProjectRecordForEdit = null;
    }

    handleProjectChange() {
        console.log('Project change detected, refreshing list');
        this.closeForm();

        const listCmp = this.template.querySelector('c-project-list');
        if (listCmp) {
            listCmp.refresh(); 
            console.log('Project list refreshed');
        } else {
            console.warn('Project list component not found!');
        }
    }
}