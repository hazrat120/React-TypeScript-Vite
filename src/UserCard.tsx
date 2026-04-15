type UsersProps = {
  name: string;
  age: number;
};

const UserCard = ({ name, age }: UsersProps) => {
  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <h1 className="text-2xl font-bold pb-2">{name}</h1>
      <p>Age: {age}</p>
    </div>
  );
};

export default UserCard;
