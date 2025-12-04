function Header({ teacher_name, teacher_subject }) {
  return (
    <header>
      <h1>Teacher: {teacher_name}</h1>
      <h2>Subject: {teacher_subject}</h2>
    </header>
  );
}

export default Header;
