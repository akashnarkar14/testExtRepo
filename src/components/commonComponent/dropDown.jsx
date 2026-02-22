import React, { useState } from "react";
import { Box, Card, CardContent, Typography, Grid } from "@mui/material";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

const initialTodos = {
  todo: [
    {
      id: "1",
      text: "Learn Reactggghhhhhhhhhhhhhhhhhhhhhhhkjfjijgfigfigjgh fhhhhdhfsgfjhdgshghfgsdhfbsdhfgshjfsdfhgdfjhshfdjsk",
    },
    { id: "2", text: "Study DnD" },
    { id: "3", text: "sahgsajh" },
    { id: "4", text: "sahgsajh" },
    { id: "5", text: "sahgsajh" },
  ],
  inProgress: [{ id: "6", text: "Build Todo App skjskajskaskjaskk hgjhbj" }],
  waitingForInput: [{ id: "7", text: "Build Todo App skjskajskaskjaskk hgjhbj" }],
  completed: [{ id: "8", text: "Setup Project" }],
  notDoing: [{ id: "9", text: "Setup Projectsdsd" }]
};

const columns = [
  { id: "todo", title: "Todo" },
  { id: "inProgress", title: "In Progress" },
  { id: "waitingForInput", title: "Waiting For Input" },
  { id: "completed", title: "Completed" },
  { id: "notDoing", title: "Not Doing" },
];

export default function DropDownMain() {
  const [todos, setTodos] = useState(initialTodos);

  const onDragEnd = ({ source, destination }) => {
    if (!destination) return;

    const sourceCol = source.droppableId;
    const destCol = destination.droppableId;

    const sourceItems = [...todos[sourceCol]];
    const destItems = sourceCol === destCol ? sourceItems : [...todos[destCol]];

    const [movedItem] = sourceItems.splice(source.index, 1);
    destItems.splice(destination.index, 0, movedItem);

    setTodos({
      ...todos,
      [sourceCol]: sourceItems,
      [destCol]: destItems,
    });
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Grid
        container
        spacing={2}
        backgroundColor={"white"}
        p={2}
        borderRadius={3}
        justifyContent="center"
        alignItems="stretch" // 🔑 equal height columns
      >
        {columns.map((column) => (
          <Grid item xs={12} md={4} key={column.id} sx={{ display: "flex" }}>
            <Box
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Typography
                variant="subtitle1"
                align="center"
                mb={1}
                backgroundColor={"#f4f6f8"}
                borderRadius={2}
              >
                {column.title}
              </Typography>

              <Droppable droppableId={column.id}>
                {(provided) => (
                  <Box
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    sx={{
                      flexGrow: 1, // 🔑 fill remaining height
                      p: 2,
                      backgroundColor: "#f4f6f8",
                      borderRadius: 2,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                    }}
                  >
                    {todos[column.id].map((todo, index) => (
                      <Draggable
                        key={todo.id}
                        draggableId={todo.id}
                        index={index}
                      >
                        {(provided) => (
                          <Card
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            sx={{
                              mb: 2,
                              width: 150,
                              cursor: "grab",
                            }}
                          >
                            <CardContent>
                              <Typography
                                variant="body2"
                                sx={{
                                  display: "-webkit-box",
                                  WebkitLineClamp: 3,
                                  WebkitBoxOrient: "vertical",
                                  overflow: "hidden",
                                  textOverflow: "ellipsis",
                                  wordBreak: "break-word",
                                }}
                              >
                                {todo.text}
                              </Typography>
                            </CardContent>
                          </Card>
                        )}
                      </Draggable>
                    ))}

                    {provided.placeholder}
                  </Box>
                )}
              </Droppable>
            </Box>
          </Grid>
        ))}
      </Grid>
    </DragDropContext>
  );
}
