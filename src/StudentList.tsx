import { useEffect, useState } from "react";
import "./StudentList.css";

interface Address {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
        lat: string;
        lng: string;
    };
}

interface Company {
    name: string;
    catchPhrase: string;
    bs: string;
}

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    address: Address;
    phone: string;
    website: string;
    company: Company;
}

const StudentList = () => {
    const [users, setUsers] = useState<User[]>();
    const [loading, setLoading] = useState<boolean>(false);

    const getUsers = async () => {
        try {
            setLoading(true);
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await response.json();
            setUsers(data);
        } catch (error) {
            console.error("Error fetching users:", error);
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(()=> {
        // Fetch users on component mount
        getUsers();
    }, [])

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    if (!users || users.length === 0) {
        return <div className="no-users">No users found.</div>;
    }

    return (
        <div className="student-list-container">
            {users?.map(user => (
                <div className="user-card" key={user.id}>
                    <h2>{user.name}</h2>
                    <p>Email: {user.email}</p>
                    <p>Phone: {user.phone}</p>
                    <p>Company: {user.company.name}</p>
                </div>
            ))}
        </div>
    )


}

export default StudentList;