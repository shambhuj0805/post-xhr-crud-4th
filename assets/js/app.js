const cl = console.log;

const Base_URL = `https://jsonplaceholder.typicode.com`

const Post_URL = `${Base_URL}/posts`


const spinner = document.getElementById('spinner');
const postConatiner = document.getElementById('postConatiner');
const postForm = document.getElementById('postForm')
const titleControl = document.getElementById('title');
const bodyControl = document.getElementById('body');
const userIdControl = document.getElementById('userId');
// const addBtn = document.getElementById('addBtn');
const updateBtn = document.getElementById('updateBtn');

function snackbar (msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 3000
    })
};


function PostCardCreate(arr){
    let result = ''
    arr.forEach(p => {
        result += `
        <div class="col-md-4 mb-3" id='${p.id}'>
                    <div class="card h-100">

                        <div class="card-header">
                            <h3>${p.title}</h3>
                        </div>

                        <div class="card-body">
                            <p>${p.body}</p>
                        </div>

                        <div class="card-footer  d-flex justify-content-between">
                            <button onclick='onEdit(this)' class="btn btn-primary btn-sm">Edit</button>
                            <button onclick='onDelete(this)' class="btn btn-danger btn-sm">Delete</button>
                        </div>

                    </div>
        </div>
        `
        postConatiner.innerHTML = result
    });
}


function fetchPost(){
    let xhr = new XMLHttpRequest()

    xhr.open('GET', Post_URL)

    xhr.send(null)

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)
            cl(res);
            PostCardCreate(res);
        }
    }
}
fetchPost();



function onPostSubmit(eve){
    spinner.classList.remove('d-none')

    eve.preventDefault()

    let POST_OBJ ={
        title : titleControl.value,
        body : bodyControl.value,
        userId : userIdControl.value,
    }

    let xhr = new XMLHttpRequest()

    xhr.open('POST', Post_URL)

    xhr.send(JSON.stringify(POST_OBJ))

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)
            
            let col = document.createElement('div')
            col.className = 'col-md-4 mb-3'
            col.id = res.id

            col.innerHTML = `
            <div class="card h-100">

                        <div class="card-header">
                            <h3>${POST_OBJ.title}</h3>
                        </div>

                        <div class="card-body">
                            <p>${POST_OBJ.body}</p>
                        </div>

                        <div class="card-footer  d-flex justify-content-between">
                            <button onclick='onEdit(this)' class="btn btn-primary btn-sm">Edit</button>
                            <button onclick='onDelete(this)' class="btn btn-danger btn-sm">Delete</button>
                        </div>

            </div>
            `
        postForm.reset()
        postConatiner.prepend(col)
        }else{
            snackbar('Something went wrong', 'error')
        }
        spinner.classList.add('d-none')
    }
}


function onEdit(eve){
    spinner.classList.remove('d-none')
    let EDIT_ID = eve.closest('.col-md-4').id
    localStorage.setItem('EDIT_ID', EDIT_ID);
    
    let EDIT_URL = `${Base_URL}/posts/${EDIT_ID}`

    let xhr = new XMLHttpRequest()

    xhr.open('GET', EDIT_URL)

    xhr.send(null)

    xhr.onload = function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)
            
            titleControl.value = res.title
            bodyControl.value = res.body
            userIdControl.value = res.userId

            addBtn.classList.add('d-none')
            updateBtn.classList.remove('d-none')
        }else{
            snackbar('Something went wrong', 'error')
        }
        spinner.classList.add('d-none')
    }
}

function onPOSTUDATE(){
    spinner.classList.remove('d-none')
    let UPDATE_ID = localStorage.getItem('EDIT_ID')

    let UPDATE_URL = `${Base_URL}/posts/${UPDATE_ID}`

    let UPDATE_OBJ = {
        title : titleControl.value,
        body : bodyControl.value,
        userId : userIdControl.value,
        id : UPDATE_ID
    }
    
    let xhr = new XMLHttpRequest()

    xhr.open('PATCH', UPDATE_URL)

    xhr.send(JSON.stringify(UPDATE_OBJ))

    xhr.onload =function(){
        if(xhr.status >= 200 && xhr.status <= 299){
            let res = JSON.parse(xhr.response)
            
            let col = document.getElementById(UPDATE_ID)
            let h3 = col.querySelector('.card-header h3')
            h3.innerText =UPDATE_OBJ.title
            let p = col.querySelector('.card-body p')
            p.innerText = UPDATE_OBJ.body

             postForm.reset()

            snackbar(`Post id ${UPDATE_ID} updated successfully !!!`, 'success')

            addBtn.classList.remove('d-none')
            updateBtn.classList.add('d-none')
        }else{
            snackbar('Something went wrong', 'error')
        }
        spinner.classList.add('d-none')
    }
}

function onDelete(eve){
    Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        spinner.classList.remove('d-none')
        let DELETE_ID = eve.closest('.col-md-4').id

        let DELETE_URL = `${Base_URL}/posts/${DELETE_ID}`

        let xhr = new XMLHttpRequest()

        xhr.open('DELETE', DELETE_URL)

        xhr.send(null)

        xhr.onload = function(){
            if(xhr.status >= 200 && xhr.status <= 299){
                let res = JSON.parse(xhr.response)
                
                eve.closest('.col-md-4').remove();
            }else{
                snackbar('Something went wrong', 'error')
            }
            spinner.classList.add('d-none')
        }
    });
}




postForm.addEventListener('submit', onPostSubmit);
updateBtn.addEventListener('click', onPOSTUDATE);