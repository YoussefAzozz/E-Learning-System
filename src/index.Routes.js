import databaseConnection from "../DB/Connection.js";
import globalErrorHandlong from "./errorHandling/GlobalErrorHandling.js";
import authRouter from "./routes/auth.Routes.js"
import userRouter from "../src/routes/user.Routes.js";
import courseRouter from "../src/routes/course.Routes.js";
import cartRouter from "../src/routes/cart.routes.js";
import couponRouter from "../src/routes/coupon.routes.js";
import sectionRouter from "../src/routes/section.routes.js";
import lessonRouter from "../src/routes/lesson.routes.js";
const bootstrap = (app,express)=>{

    app.use(express.json());

    app.use("/auth",authRouter);
    app.use("/user",userRouter);
    app.use("/course",courseRouter);
    app.use("/cart",cartRouter);
    app.use("/coupon",couponRouter);
    app.use("/section",sectionRouter);
    app.use("/lesson",lessonRouter);

    databaseConnection();
    app.use(globalErrorHandlong);
    app.use("*",(req,res)=>{
        res.status(404).json({message:"In-Valid Routing"});
    });
} 


export default bootstrap;