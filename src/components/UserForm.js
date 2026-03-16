import { Formik } from 'formik';
import * as Yup from 'yup';

function UserForm({ onSubmit, onCancel, isBusy }) {
  const validationSchema = Yup.object({
    name: Yup.string().trim().required('User name required'),
    email: Yup.string().trim().email('Enter valid email').required('Email required'),
    role: Yup.string().trim().required('Role required'),
  });

  return (
    <Formik
      initialValues={{
        name: '',
        email: '',
        role: '',
      }}
      validationSchema={validationSchema}
      onSubmit={async (values, { resetForm }) => {
        await onSubmit(values);
        resetForm();
      }}
    >
      {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Full name</span>
            <input
              name="name"
              placeholder="Dilshod Aliyev"
              value={values.name}
              disabled={isBusy}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.name && errors.name ? (
              <small className="field-error">{errors.name}</small>
            ) : null}
          </label>

          <label className="form-field">
            <span>Email</span>
            <input
              name="email"
              placeholder="dilshod@example.com"
              value={values.email}
              disabled={isBusy}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.email && errors.email ? (
              <small className="field-error">{errors.email}</small>
            ) : null}
          </label>

          <label className="form-field full-width">
            <span>Role</span>
            <input
              name="role"
              placeholder="Backend Developer"
              value={values.role}
              disabled={isBusy}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.role && errors.role ? (
              <small className="field-error">{errors.role}</small>
            ) : null}
          </label>

          <div className="form-actions full-width">
            <button
              className="ghost-button"
              type="button"
              onClick={onCancel}
              disabled={isBusy}
            >
              Cancel
            </button>
            <button className="primary-button" type="submit" disabled={isBusy}>
              {isBusy ? 'Saving...' : 'Add user'}
            </button>
          </div>
        </form>
      )}
    </Formik>
  );
}

export default UserForm;
