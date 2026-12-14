export const fileURL =
    "https://drive.google.com/file/d/1LAbr4wKfUYn9eRcd7kL6TBOgdiM4cwUx/view?usp=sharing";

export const viewResume = () => {
  return (
    <a href={fileURL} target="_blank" rel="noopener noreferrer">
      Click to view resume in browser
    </a>
  );
};

export default viewResume;
