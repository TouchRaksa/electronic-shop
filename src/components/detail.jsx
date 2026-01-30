import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { addDoc, collection, Timestamp } from "firebase/firestore";
import { auth, db } from "../firebase";

function Detail() {
  const location = useLocation();
  const navigate = useNavigate();
  const { image, name, price, description } = location.state || {}; // <-- fixed

  const [shipping, setShipping] = useState("pickup");
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleOrder = async () => {
    if (!email || !firstName || !lastName || !phone) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await addDoc(collection(db, "orders"), {
        userId: auth.currentUser?.uid || "guest",
        product: { name, image, price, description }, // <-- fixed
        shippingMethod: shipping,
        totalPrice: price,
        status: "pending",
        createdAt: Timestamp.now(),
      });

      alert("Order placed successfully!");
      navigate("/home");
    } catch (error) {
      console.error(error);
      alert("Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-200 dark:bg-gray-900 font-sans text-gray-800 dark:text-white min-h-screen flex items-center justify-center mt-[-150px]">
      <div className="max-w-4xl w-full px-6 py-16">

        {/* ORDER SUMMARY */}
        <div className="bg-white dark:bg-gray-700 rounded-2xl shadow-2xl p-10">
          <p className="text-4xl font-bold mb-4">Order Summary</p>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">
            Review your item and select delivery method.
          </p>

          <div className="flex flex-col md:flex-row items-center md:items-start space-x-0 md:space-x-8">
            <img
              className="h-40 w-50 rounded-xl object-cover shadow-lg mb-4 md:mb-0"
              src={image}
              alt={name}
            />
            <div>
              <p className="text-3xl font-bold mb-2">{name}</p>
              <p className="text-2xl text-green-600 font-semibold text-indigo-600 dark:text-indigo-400 mb-2">${price}</p>
              <p className="text-lg text-gray-700 dark:text-gray-300">{description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Detail;
