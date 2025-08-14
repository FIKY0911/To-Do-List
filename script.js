let active = document.querySelector('#push')
let result = document.querySelector('#newtask input')
let title = document.createElement('h3')
let task = document.querySelector('#tasks')

active.addEventListener('click', function() {
    if(result.value.length == 0) { // jika input kosong
        alert('Please enter a Task!');
    } else{ 
        // task.innerHTML += 
        // `<div class="task">
        //     <span id="taskname">
        //         ${result.value}
        //     </span>
            
        //     <button class="delete">
        //     <i class="far fa-solid fa-trash-alt"></i>
        //     </button>

        // </div>`; // menambahkan task baru
        // Buat elemen task
        const taskDiv = document.createElement('div');
        taskDiv.classList.add('task');

        // Buat span nama task
        const span = document.createElement('span');
        span.id = 'taskname';
        span.textContent = result.value;

        // Buat tombol delete
        const deltBtn = document.createElement
        ('button');
        deltBtn.classList.add('delete');
        deltBtn.innerHTML = `<i class="far fa-solid fa-trash-alt"></i>`;

        // Susun element
        taskDiv.append(span, deltBtn);
        task.appendChild(taskDiv); // menambahkan task ke dalam task list

        let current_tasks = document.querySelectorAll('.delete'); // mengambil semua tombol delete
        for (let delBtn of current_tasks) { // menambahkan event listener untuk setiap tombol delete
            delBtn.addEventListener('click', function() {
                this.parentNode.remove(); // menghapus task
            });
        }

        let tasks = document.querySelectorAll('.task'); // mengambil semua task
        for (let t of tasks) { // menambahkan event listener untuk setiap task
            t.addEventListener('click', function() {
                this.classList.toggle('completed'); // menandai task sebagai selesai
            });
        }

        result.value = ""; //Mengosongkan input setelah menambahkan nilai
    }
});

// ⌨️ Tambahkan task dengan tombol Enter
result.addEventListener("keydown", function(e) {
    if (e.key === "Enter") { // jika tombol yang ditekan adalah Enter
        active.click(); // menambahkan task baru
    }
});
