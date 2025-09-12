let tasks = 0;
document.getElementById('add-btn').addEventListener('click', function() {
    let content = document.getElementById('taskInput').value;
    if(content) {
        let grid = document.getElementById('todoGrid');
        let DIV = document.createElement('div');
        DIV.className = 'todo-item';
        DIV.id = 'todo-item' + tasks;
DIV.innerHTML = `
  <input type="checkbox" id="checkbox${tasks}" class="checkbox">
  <span class="todo-text" id="todo-text${tasks}">${content}</span>
    <button class="edit-btn" id ="edit${tasks}">Edit</button>
  <button class="delete-btn" id ="delete${tasks}">Delete</button>
`;

        grid.appendChild(DIV);
        document.getElementById('taskInput').value = '';
        tasks++;
    }
});
document.getElementById('todoGrid').addEventListener('click', function(event) {
  if (event.target.classList.contains('checkbox')) {
    let id = event.target.id.split('checkbox')[1];
    let item = document.getElementById('todo-text' + id);
    item.classList.toggle('completed');
  }
    if (event.target.classList.contains('delete-btn')) {
        let id = event.target.id.split('delete')[1];
        let item = document.getElementById('todo-item' + id);
        item.remove();
        tasks--;
    }
if (event.target.classList.contains('edit-btn')) {
    let id = event.target.id.split('edit')[1];
    let item = document.getElementById('todo-text' + id);
    let newText = prompt("Edit your task:", item.textContent);
    item.textContent=newText;
}

});
document.getElementById('filterSelect').addEventListener('change', function() {
    let filter = this.value;
    let allTasks = document.querySelectorAll('.todo-text');
    if (filter === 'all') {
      for(let target of allTasks) {
        target.parentElement.classList.remove('hidden');
      }
    } else if (filter === 'completed') {
      for(let target of allTasks) {
        if (target.classList.contains('completed')) {
          target.parentElement.classList.remove('hidden');
        } else {
          target.parentElement.classList.add('hidden');
        }
      }
    } else if (filter === 'pending') {
      for(let target of allTasks) {
        if(target.classList.contains('completed')) {
          target.parentElement.classList.add('hidden');
        }
        else {
          target.parentElement.classList.remove('hidden');
        }
      }}
});
