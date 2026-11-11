import getConnection from "../config/database";

const handleCreateUser = async (
  fullName: string,
  email: string,
  address: string,
) => {
  //insert into database
  const connection = await getConnection();

  try {
    const sql =
      "INSERT INTO `users`(`name`,`email`, `address`) VALUES (?, ?, ?)";
    const values = [fullName, email, address];
    const [result, fields] = await connection.execute(sql, values);
    return result;
  } catch (err) {
    return [];
  }
};

const getAllUsers = async () => {
  const connection = await getConnection();
  try {
    const [results, fields] = await connection.query("SELECT * FROM `users`");
    return results;
  } catch (err) {
    return [];
  }
};

const handleDeleteUser = async (id: any) => {
  const connection = await getConnection();
  try {
    const sql = "DELETE FROM `users` WHERE `id` = ? LIMIT 1";
    const values = [id];

    const [result, fields] = await connection.execute(sql, values);

    console.log(result);
    console.log(fields);
  } catch (err) {
    return [];
  }
};
const getUserById = async (id: any) => {
  const connection = await getConnection();
  try {
    const sql = "SELECT * FROM `users` WHERE `id` = ?";

    const values = [id];

    const [result, fields]: any = await connection.execute(sql, values);

    return result[0];
  } catch (err) {
    return [];
  }
};

const updateUserById = async (
  id: string,
  fullName: string,
  email: string,
  address: string,
) => {
  const connection = await getConnection();
  try {
    const sql =
      "UPDATE `users` SET `name` = ?, `email` = ?, `address` = ?  WHERE `id` = ? LIMIT 1";
    const values = [fullName, email, address, id];

    const [result, fields] = await connection.execute(sql, values);
  } catch (err) {}
};
export {
  handleCreateUser,
  getAllUsers,  
  handleDeleteUser,
  getUserById,
  updateUserById,
};
