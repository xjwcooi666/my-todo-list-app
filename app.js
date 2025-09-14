// 找到我们需要的 HTML 元素
const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

// 绑定事件，注意这里使用了箭头函数
addBtn.addEventListener('click', (event) => {
  event.preventDefault(); // 阻止表单提交的默认行为
  addTodoItem();
});

// 你的 addTodoItem 函数
function addTodoItem() {
  // 1. 获取输入框的值
  const todoText = todoInput.value;
  
  // 2. 检查输入是否为空
  if (todoText === '') {
    alert("请输入任务内容！");
    return; // 如果为空，则不执行后续操作
  }
  
  // 3. 创建 li 元素
  const li = document.createElement('li');
  
  // 4. 为 li 添加点击事件，用于标记完成
  li.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  // 5. 创建一个 span 元素用于包裹文本，防止被按钮覆盖
  const span = document.createElement('span');
  span.textContent = todoText;

  // 6. 创建删除按钮
  const button = document.createElement('button');
  button.textContent = '删除';
  
  // 7. 为删除按钮添加点击事件
  button.addEventListener('click', () => {
    todoList.removeChild(li);
  });
  
  // 8. 将 span 和 button 添加到 li 中
  li.appendChild(span);
  li.appendChild(button);
  
  // 9. 将 li 添加到 todoList 中
  todoList.appendChild(li);
  
  // 10. 清空输入框
  todoInput.value = '';
}