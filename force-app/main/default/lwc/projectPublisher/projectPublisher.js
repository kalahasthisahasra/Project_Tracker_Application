import { LightningElement, wire, api } from 'lwc';
import { publish, MessageContext } from 'lightning/messageService';
import PROJECT_STATUS_MESSAGE_CHANNEL from '@salesforce/messageChannel/ProjectStatusMessageChannel__c';

export default class ProjectPublisher extends LightningElement {
    _projectStatus = 'Unknown';
    messageContext;
    isContextReady = false;
    isStatusReady = false;

    @wire(MessageContext)
    wiredMessageContext(context) {
        if (!context) {
            return;
        }
        this.messageContext = context;
        this.isContextReady = true;
        this.publishStatus();
    }

    @api
    set projectStatus(value) {
        // console.log("set projectStatus -> val: "+value);
        if (this._projectStatus !== value) {
            this._projectStatus = value;
            this.isStatusReady = true;
            this.publishStatus();
        }
    }

    get projectStatus() {
        return this._projectStatus;
    }

    connectedCallback(){
            console.log("projectPublisher - connectedCallback called");
        }
        renderedCallback(){
            console.log("projectPublisher - renderedCallback called");
        }
        disconnectedCallback(){
            console.log("projectPublisher - disconnectedCallback called");
        }
        errorCallback(error){
            console.log("projectPublisher - errorCallback called -> " +error);
        }



    publishStatus() {
        if(this.isContextReady && this.isStatusReady){
            const payload = {
                status: this._projectStatus
            };
            publish(this.messageContext, PROJECT_STATUS_MESSAGE_CHANNEL, payload);
            // console.log('Published:', this._projectStatus);
        }
    }
}