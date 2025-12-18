import { LightningElement, track, api, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import createProject from '@salesforce/apex/ProjectController.createProject';
import updateProject from '@salesforce/apex/ProjectController.updateProject';
import getAllOwners from '@salesforce/apex/ProjectController.getAllOwners';
import { notifyRecordUpdateAvailable } from 'lightning/uiRecordApi';

export default class ProjectForm extends LightningElement {

    @track projectName = '';
    @track status = '';
    @track owner = '';
    @track startDate = '';
    @track endDate = '';
    @track description = '';
    @track isEditClicked = false;
    @track selectedProjectId;
    @track ownerOptions = [];
    @track isFormOpen = false;

    _selectedProjectRecord;

    statusOptions = [
        { label: 'Planned', value: 'Planned' },
        { label: 'In Progress', value: 'In Progress' },
        { label: 'Completed', value: 'Completed' }
    ];

    @wire(getAllOwners)
    wiredGetAllOwners({ data, error }) {
        if (data){
           this.ownerOptions = data.map(user => ({
               label: user.Name,
               value: user.Id
           }));
           console.log('Owners fetched:', this.ownerOptions);
        } else if (error) {
            console.error('Error fetching owners', error);
        }
    }

    connectedCallback(){
            console.log("projectForm - projectist called");
        }
        renderedCallback(){
            console.log("projectForm - renderedCallback called");
        }
        disconnectedCallback(){
            console.log("projectForm - disconnectedCallback called");
        }
        errorCallback(error){
            console.log("projectForm - errorCallback called -> " +error);
        }


    get isSaveDisabled() {
        const disabled = !this.projectName || !this.status || !this.startDate || !this.owner || (this.endDate && this.endDate < this.startDate);
        console.log('isSaveDisabled:', disabled);
        return disabled;
    }

    @api
    get selectedProjectRecord() {
        return this._selectedProjectRecord;
    }

    set selectedProjectRecord(value) {
        this._selectedProjectRecord = value;

        if (value) {          
            this.projectName = value.Name || '';
            this.status = value.Status__c || '';
            this.owner = value.Owner__c || '';
            this.startDate = value.Start_Date__c || '';
            this.endDate = value.End_Date__c || '';
            this.description = value.Description__c || '';
            this.selectedProjectId = value.Id || '';
            this.isEditClicked = true;

            console.log('Project Form received for editing:', value);
        } else {
            console.log('No project provided, clearing form');
            this.clearForm();
        }
    }

    handleInputChange(event) {
        const { name, value } = event.target;
        console.log(`Input changed: ${name} = ${value}`);

        switch (name) {
            case 'projectName': this.projectName = value; break;
            case 'status': this.status = value; break;
            case 'owner': this.owner = value; break;
            case 'startDate': this.startDate = value; break;
            case 'endDate': this.endDate = value; break;
            case 'description': this.description = value; break;
        }
    }

    clearForm() {
        console.log('Clearing form');
        this.projectName = '';
        this.status = '';
        this.owner = '';
        this.startDate = '';
        this.endDate = '';
        this.description = '';
    }

    handleClose() {
        console.log('Closing form');
        this.clearForm();
        this.isEditClicked = false;
        this.selectedProjectId = null;

        this.dispatchEvent(new CustomEvent('closeform'));
    }

    async handleSave() {
        try {
            console.log('Saving project...');
            
            if (this.endDate && this.startDate && this.endDate < this.startDate) {
                console.error('End Date cannot be before Start Date');
                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Error',
                        message: 'End Date cannot be before Start Date',
                        variant: 'error'
                    })
                );
                return;
            }

            const project = {
                Name: this.projectName,
                Status__c: this.status,
                Owner__c: this.owner,
                Start_Date__c: this.startDate,
                End_Date__c: this.endDate,
                Description__c: this.description
            };
            console.log('Project object prepared:', project);

            let recordId;

            if (this.selectedProjectId) {
                console.log('Updating existing project with Id:', this.selectedProjectId);
                project.Id = this.selectedProjectId;
                await updateProject({ project });
                recordId = this.selectedProjectId;

                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'Project updated successfully',
                        variant: 'success'
                    })
                );
            } else {
                console.log('Creating new project');
                await createProject({ project });

                this.dispatchEvent(
                    new ShowToastEvent({
                        title: 'Success',
                        message: 'Project created successfully',
                        variant: 'success'
                    })
                );
            }

            if (recordId) {
                console.log('Notifying record update for Id:', recordId);
                notifyRecordUpdateAvailable([{ recordId }]);
            }

            console.log('Dispatching projectchange event to parent');
            this.dispatchEvent(new CustomEvent('projectchange'));

            this.clearForm();
        } catch (error) {
            console.error('Error saving project:', error);
            this.dispatchEvent(
                new ShowToastEvent({
                    title: 'Error',
                    message: error.body?.message || 'Something went wrong',
                    variant: 'error'
                })
            );
        }
    }
}