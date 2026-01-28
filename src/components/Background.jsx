const Background = () => {
  return (
    <>
      <div className="fixed inset-0 -z-30 bg-dot-pattern opacity-30"></div>

      <div className="fixed top-[-30%] left-[10%] w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[140px] -z-20"></div>

      <div className="fixed top-[20%] right-[10%] w-[400px] h-[400px] bg-blue-500/20 rounded-full blur-[120px] -z-20"></div>
    </>
  );
};

export default Background;
