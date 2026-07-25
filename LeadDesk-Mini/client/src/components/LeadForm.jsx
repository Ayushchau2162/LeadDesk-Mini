import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import styles from "../styles/LeadForm.module.css";

const LeadForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await axios.post("/api/leads", data);
      toast.success("Thank you! We will contact you soon.");
      reset();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className={styles.formCard}>
      <h3>Get Started Today</h3>
      <p>
        Fill out the form below and our team will reach out within 24 hours.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
        <div className={styles.field}>
          <label>Full Name</label>
          <input
            {...register("name", { required: "Name is required" })}
            placeholder="John Doe"
          />
          {errors.name && (
            <span className={styles.error}>{errors.name.message}</span>
          )}
        </div>

        <div className={styles.field}>
          <label>Email Address</label>
          <input
            {...register("email", {
              required: "Email is required",
              pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
            })}
            placeholder="john@example.com"
          />
          {errors.email && (
            <span className={styles.error}>{errors.email.message}</span>
          )}
        </div>

        <div className={styles.field}>
          <label>Budget Range</label>
          <select
            {...register("budget", { required: "Please select a budget" })}
          >
            <option value="">Select range</option>
            <option value="<$1k">&lt; $1,000</option>
            <option value="$1k-$5k">$1,000 - $5,000</option>
            <option value="$5k-$10k">$5,000 - $10,000</option>
            <option value="$10k+">$10,000+</option>
          </select>
          {errors.budget && (
            <span className={styles.error}>{errors.budget.message}</span>
          )}
        </div>

        <div className={styles.field}>
          <label>Message</label>
          <textarea
            {...register("message", {
              required: "Message is required",
              minLength: { value: 10, message: "Minimum 10 characters" },
            })}
            placeholder="Tell us about your project..."
            rows="4"
          />
          {errors.message && (
            <span className={styles.error}>{errors.message.message}</span>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={styles.submitBtn}
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default LeadForm;
