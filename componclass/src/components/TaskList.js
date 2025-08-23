import { Component } from "react";
import styled from "styled-components";

const List = styled.ul`
    list-style: none;
    background:rgb(138, 0, 119);
    width: 1500px;
    padding: 80px;
`

const Item = styled.li`
    background:rgb(117, 75, 112);
    width: 300px;
`

const Btn = styled.button`
    background:rgb(255, 160, 244);
    padding: 10px;
     
`

let tasks = [
  { id: 1, text: "Вивчити вірш" },
  { id: 2, text: "Зробити домашку" },
  { id: 3, text: "Замовити подарунок" },
  { id: 4, text: "ПРиготувати сніданок" },
  { id: 5, text: "Прочитати книгу" },
  { id: 6, text: "Вигуляти песика" },
];

export class TaskList extends Component {
    

  update = () => {
    
    this.forceUpdate();
  };

  delete = (id) => {
    tasks = tasks.filter((task) => task.id !== id); 
    this.update(); 
  };


render() {
    return (
      <div>
        <h2>Список завдань:</h2>
        <List>
          {tasks.map((task) => (
            <Item key={task.id}>
              {task.text}
              <Btn onClick={() => this.delete(task.id)}>Видалити</Btn>
            </Item>
          ))}
        </List>
      </div>
    );
  }

}

