import {test,expect} from '../fixtures/PageFixtures';
import {RandomDataUtil} from '../utils/dataGenerator';

test('customer registration @master',async({homePage,registerPage})=>{
    await homePage.clickMyAccount();
    await homePage.clickRegister();

    const pass=RandomDataUtil.getPassword(12);
    await registerPage.customerDetails(RandomDataUtil.getFirstName(),
    RandomDataUtil.getLastName(),RandomDataUtil.getEmail(),RandomDataUtil.getPhoneNumber(),
    pass,pass);
})