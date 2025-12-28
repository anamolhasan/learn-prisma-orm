import { prisma } from "./lib/prisma";


async function run(){
    // const createUser = await prisma.user.create({
    //     data:{
    //         name:'Mozahidol Islam',
    //         email:'mozahid@gmail.com'
    //     }
    // })
    // console.log('Created user:', createUser)


    // create post for user id  1
    // const createPost = await prisma.post.create({
    //     data: {
    //         title:'This is title',
    //         content: 'This is a big content',
    //         authorId:1
    //     }
    // })
    // console.log('Create Post:', createPost)

    // create profile
    // const createdProfile = await prisma.profile.create({
    //     data: {
    //         bio:'Web Dev at PH',
    //         userId:1
    //     }
    // })
    // console.log('create Profile:', createdProfile)


    const user = await prisma.user.findMany({
        // include:{
        //     posts:true,
        //     profiles:true
        // }
        select:{
            id:true,
            name:true,
            email:true,
            posts:true,
            profiles:true
        }
    })
    console.dir(user, {depth:Infinity})

}
run()