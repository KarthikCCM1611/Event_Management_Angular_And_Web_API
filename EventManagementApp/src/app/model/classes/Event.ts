export class Event {
    id: string
    name: string;
    shortDescription: string;
    description: string;
    maxNoOfParticipants: number;
    startDate: string;
    endDate: string;
    constructor() {
        this.id = "";
        this.name = "";
        this.shortDescription = "";
        this.description = "";
        this.maxNoOfParticipants = 0;
        this.startDate = "";
        this.endDate = "";
    }
}