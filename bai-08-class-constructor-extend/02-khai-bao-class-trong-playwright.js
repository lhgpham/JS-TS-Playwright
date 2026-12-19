class PlaywrightHelper{
    constructor(page){
        this.page = page;
    }
    clickElement(locator){
        this.page.click(locator);// của thư viện playwright
    }
    fillText(locator, text){
        this.page.fill(locator, text);// của thư viện playwright
    }
    selectOption(locator, option){

    }
    getText(locator){

    }
    acceptAlert(){

    }
}


const playwrightHelper = new PlaywrightHelper(page);
playwrightHelper.getText("button_login");