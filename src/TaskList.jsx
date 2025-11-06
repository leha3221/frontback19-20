function TaskList(){
    const tasks =[
        {id: 1, title: 'изучить jsx', completed: true},
        {id: 2, title: 'разобратсья с компонентами', completed: false},
        {id: 3, title: 'освоить работу с props', completed: false},
        {id: 4, title: 'отклеить этикетки от бананов', completed: false}
    ];
    return(
        <div className="task-list">
            <h2>Список задач</h2>
            <ul>
                {tasks.map(task=>(
                    <li key={task.id}>
                        <span>{task.title}</span>
                        {task.completed ? '✅' : '⏳'}
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default TaskList;