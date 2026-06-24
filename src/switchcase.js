let browser = 'IE';

switch (browser.trim().toLowerCase()) {   //Chrome
    case 'chrome': console.log('launch chrome');
        break;
    case 'safari': console.log('launch safari');
        break;
    case 'edge': console.log('launch edge');
        break;
    case 'ff': console.log('launch firefox');
        break;
    default: console.log("Pls pass right browser");
        break;
    case 'brave': console.log('launch brave');
        break;
}
    console.log('enter url');

        console.log('======================');

        //Avoid switch cases with numbers likes marks in grading system
        //Also avoid it in boolean cases 

        //Use cases -
        //cross browser logic 
        //months cases 
        //RBAC : role vased acces roles
        //Multiple environment

        //nested switch case
        let env = 'qa';
        let username = 'admin';

        switch (env) {
            case 'qa':
                console.log('Enter the user Info');
                switch (username) {
                    case 'admin':
                        console.log('log  with user name');
                        break;
                }
                break;
        }