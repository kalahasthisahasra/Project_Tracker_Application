public with sharing class ProjectController {
   
        //retrieving project data
        @AuraEnabled(cacheable=true)
        public static List<Project__c> getProjects(){
            try {
                return [
                   Select Id,Name,Status__c,Owner__c,Owner__r.Name,Start_Date__c,End_Date__c,Description__c
                   from Project__c order by Name asc
                ];
            } catch (Exception e) {
                throw new AuraHandledException(e.getMessage());
            }
        }
 
 
        //creating project
        @AuraEnabled
        public static String createProject(Project__c project){
            try {
                    insert project;
                   
                    return 'Project Created Successfully';
           
            } catch (Exception e) {
                throw new AuraHandledException(e.getMessage());
            }
        }
 
        //updating project
        @AuraEnabled
        public static String updateProject(Project__c project){
            try {
                    update project;
                   
                    return 'Project Updated Successfully';
           
            } catch (Exception e) {
                throw new AuraHandledException(e.getMessage());
            }
        }

        @AuraEnabled(cacheable=true)
        public static List<User> getAllOwners(){
            return [SELECT Id, Name from User ORDER BY Name asc];
        }
 
   
}