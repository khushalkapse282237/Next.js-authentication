import mongoose from "mongoose";

export async function dbConnect(): Promise<Response> {
  try {
    await mongoose.connect(process.env.MONGODB_URI!); // ! is used to tell typescript that the variable is not null
     const connection = mongoose.connection;

     connection.on("connected", () => {
        console.log("Connected to MongoDB");
     });
     connection.on("error", (error) => {
        console.log(error);
        process.exit(1); // 1 is used to tell the process to exit with an error
     })
    return Response.json({
        success: true,
        message: "Connected to MongoDB",
    },{
        status: 200,
    });
  } catch (error) {
    console.log(error);
    return Response.json({
        success: false,
        message: "Error connecting to MongoDB",
        error: error,
    },{
        status: 500,
    });
  }
};
