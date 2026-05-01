export const environment = {
    API_URL: "http://localhost:5059/api",
    CONTROLLER: {
        MASTER: 'Master',
        ADMIN: 'Admin',
        USER: 'User',
        AUTH: 'Auth',
    },
    AUTH_CONTROLLER: {
        REGISTER: 'Register',
        LOGIN: 'Login',
        REFRESH: 'Refresh',
        LOGOUT: 'Logout',
    },
    USER_CONTROLLER: {
        REGISTER_EVENT: 'RegisterEvent',
        GET_REGISTRATIONS_BY_USER_ID: 'GetRegistartionsByUserId',
        CANCEL_REGISTRATION: 'CancelRegistartion',
    },
    MASTER_CONTROLLER: {
        GET_ALL_EVENTS: 'GetAllEvents',
        GET_EVENT_DETAILS_BY_ID: 'GetEventById',
    },
    ADMIN_CONTROLLER: {
        CREATE_EVENT: 'CreateEvent',
        UPDATE_EVENT: 'UpdateEvent',
        DELETE_EVENT: 'DeleteEvent',
        GET_ALL_USERS_BY_EVENT_ID: 'GetAllUsersByEventId',
        GET_ALL_REGISTRATIONS: 'GetAllRegistrations',
    },
};
