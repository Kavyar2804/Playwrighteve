import {test} from '@playwright/test'


test.beforeAll('before all', ()=>{


    console.log('before all----->connect to databse');
    
})

test.beforeEach('', ()=>{

    console.log('before each-----> login to appliaction');
    

})


test.afterEach('',()=>{


 console.log('after each-----> logout to appliaction');

})


test.afterAll('',()=>{


    console.log('after all--> dis-connnect from data base');
    
})

test.describe('', ()=>{
    test('test1', () => {
    console.log('test1');

});


test('test2', () => {

    test.slow() //defualt timeout of 30s //triple the default timeout 90s

    console.log('test2');
    
    
});



})




// test.skip()
// test.only()
//test.fixme()
// test.fail()
//test.slow()
//test.deacribe()
