let myform = document.getElementById("form")
let show = document.getElementById("show")
let editId = null

myform.addEventListener('submit',async function(e){
    e.preventDefault();

    let data = {
        name: document.getElementById("name").value,
        father: document.getElementById("father").value,
        mother: document.getElementById("mother").value,
        age: document.getElementById("age").value,
        percentage: document.getElementById("percentage").value
    }
    console.log(data)

    if(editId == null){
        async function postData(){
            let res = await fetch("http://127.0.0.1:8000/api/student/add",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify(data)
            })
            let result = await res.json()
            console.log(result);
            getdata()
            myform.reset()
        }
        postData()
    }
    else{
        let res = await fetch(`http://127.0.0.1:8000/api/student/update/${editId}`,{
            method:'PUT',
            headers:{
                'Content-Type':"application/json"
            },
            body:JSON.stringify(data)
        })
        let result = await res.json()
        editId = null
        getdata()
        myform.reset()
        document.querySelector(".submit-btn").textContent = "Save Student Data"
    }
})

async function getdata(){
    try {
        let res = await fetch("http://127.0.0.1:8000/api/student/show");
        let resData = await res.json()
        console.log(resData);

        show.innerHTML = ''
        
        for (let i of resData){
            show.innerHTML+=`
            <div class="student-card" style="animation-delay: ${resData.indexOf(i) * 0.05}s">
                <div class="student-name-highlight">${i.name}</div>
                <div class="student-info">
                    <div class="info-item">
                        <span class="info-label">Father's Name:</span>
                        <span class="info-value">${i.father}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Mother's Name:</span>
                        <span class="info-value">${i.mother}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Age:</span>
                        <span class="info-value">${i.age}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Percentage:</span>
                        <span class="info-value">${i.percentage}%</span>
                    </div>
                </div>
                <div class="card-actions">
                    <button class="action-btn edit-btn" onclick="editData(${i.id})">Edit</button>
                    <button class="action-btn delete-btn" onclick="deleteData(${i.id})">Delete</button>
                </div>
            </div>`
        }
    } catch (error) {
        console.error("Error fetching data:", error)
        show.innerHTML = '<div style="text-align:center; color:var(--text-secondary); width:100%;">No students found or backend is offline.</div>'
    }
}
getdata()

async function deleteData(id) {
    let res = await fetch(`http://127.0.0.1:8000/api/student/remove/${id}`,{
        method:"DELETE",
    })
    let result = await res.json()
    console.log(result);
    getdata()
}

async function editData(id){
    editId = id
    let res = await fetch(`http://127.0.0.1:8000/api/student/show`)
    let data = await res.json()

    let singleData = data.find((item)=> item.id == id)

    document.querySelector("#name").value = singleData.name
    document.querySelector("#father").value = singleData.father
    document.querySelector("#mother").value = singleData.mother
    document.querySelector("#age").value = singleData.age
    document.querySelector("#percentage").value = singleData.percentage
    
    document.querySelector(".submit-btn").textContent = "Update Student Data"
}
