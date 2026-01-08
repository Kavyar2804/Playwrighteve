
export class Registerpage
{
 /**
   * @param {import('playwright').Page} page
   */

    constructor(page)
    {
        this.page=page
        this.nametf= page.getByPlaceholder('Enter your name')
        this.emailtf= page.getByPlaceholder('Enter Your Email')
        this.pwdtf= page.getByPlaceholder('Enter your password')
        this.rgstrbtn= page.getByRole('button',{name:'Register'})
        this.sucessmsg= page.getByText('Registered successfully').first()
     
    }


    async registeraction(name,email,pwd)
    {
           await this.nametf.fill(name)
            await this.emailtf.fill(email)
            await this.pwdtf.fill(pwd)
            await this.rgstrbtn.click()

    }



}

