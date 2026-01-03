import PostArticle from "../features/postArticles/PostArticle";
import JointEvent from "../features/jointEvent/JointEvent";
import QuestionAnswer from "../features/questionAnswer/QuestionAnswer";
import ShareIdea from "../features/shareIdea/ShareIdea";
import DonateFunds from "../features/donateFunds/DonateFunds";

export default function Dashboard() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Volunteer Dashboard</h1>
      <PostArticle />
      <JointEvent />
      <QuestionAnswer />
      <ShareIdea />
      <DonateFunds />
    </div>
  );
}
