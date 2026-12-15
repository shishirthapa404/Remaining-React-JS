import { useParams } from "react-router-dom";

const CourseDetail = () => {

    const parms = useParams()
    console.log(parms)
  return (
    <div>
        <h2 className="text-3xl font-bold underline capitalize">{parms.courseID} Course Detail Page</h2>
    </div>
  );
};

export default CourseDetail;
