import { LightningElement, wire } from 'lwc';
import { subscribe, MessageContext } from 'lightning/messageService';
import PROJECT_STATUS_MESSAGE_CHANNEL from '@salesforce/messageChannel/ProjectStatusMessageChannel__c';

export default class ProjectStatusBar extends LightningElement {
    status;
    subscription = null;

    @wire(MessageContext)
    wiredMessageContext(context) {
        if (!context) {
            return;
        }
        this.messageContext = context;
        this.subscribeStatus();
    }

        connectedCallback(){
            console.log("projectStatusBar - connectedCallback called");
        }
        renderedCallback(){
            console.log("projectStatusBar - renderedCallback called");
        }
        disconnectedCallback(){
            console.log("projectStatusBar - disconnectedCallback called");
        }
        errorCallback(error){
            console.log("projectStatusBar - errorCallback called -> " +error);
        }


    subscribeStatus() {
        if(!this.subscription){
            this.subscription = subscribe(
                this.messageContext,
                PROJECT_STATUS_MESSAGE_CHANNEL,
                (payload) => {
                    this.status = payload.status;
                    // console.log("Status from LMS received -> "+ payload.status);
                }
            );
        }
    }

    get statusClass() {
        switch (this.status) {
            case 'Planned':
                return 'status-bar planned';
            case 'In Progress':
                return 'status-bar in-progress';
            case 'Completed':
                return 'status-bar completed';
            default:
                return 'status-bar';
        }
    }


}