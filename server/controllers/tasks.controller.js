import prisma from "../prismaClient.js";

export const addTask = async (req, res) => {
  try {
    const { title } = req.body;

    const task = await prisma.task.create({
      data: {
        title,
      },
    });

    res.json(task);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const readTasks = async (req, res) => {
  try {
    const data = await prisma.task.findMany();

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.task.delete({
      where: {
        id,
      },
    });

    res.json({
      message: "Deleted",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

export const updateTask = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { title, isCompleted } = req.body;

    const updatedTask = await prisma.task.update({
      where: {
        id,
      },
      data: {
        title,
        isCompleted
      },
    });

    res.json(updatedTask);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};
