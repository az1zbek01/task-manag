import { Formik } from 'formik';
import * as Yup from 'yup';
import { STATUS_OPTIONS } from '../data/seed';

function TaskForm({ task, users, tasks, onSubmit, onCancel, isBusy }) {
  const initialValues = {
    code: task?.code || '',
    title: task?.title || '',
    description: task?.description || '',
    status: task?.status || 'todo',
    assigneeId: task?.assigneeId || '',
  };

  const validationSchema = Yup.object({
    code: Yup.string()
      .trim()
      .required('Task code required')
      .test('unique-code', 'Task code already exists', (value) => {
        if (!value) {
          return false;
        }

        const normalized = value.trim().toUpperCase();

        return !tasks.some(
          (item) => item.code === normalized && item.id !== task?.id
        );
      }),
    title: Yup.string().trim().required('Task title required'),
    description: Yup.string().trim().required('Task description required'),
    status: Yup.string().required('Status required'),
    assigneeId: Yup.string(),
  });

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      enableReinitialize
      onSubmit={async (values, { resetForm }) => {
        await onSubmit(values);
        if (!task) {
          resetForm();
        }
      }}
    >
      {({ values, errors, touched, handleChange, handleBlur, handleSubmit }) => (
        <form className="form-grid" onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Task code</span>
            <input
              name="code"
              placeholder="TSK-104"
              value={values.code}
              disabled={isBusy}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.code && errors.code ? (
              <small className="field-error">{errors.code}</small>
            ) : null}
          </label>

          <label className="form-field">
            <span>Task title</span>
            <input
              name="title"
              placeholder="Create task board"
              value={values.title}
              disabled={isBusy}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.title && errors.title ? (
              <small className="field-error">{errors.title}</small>
            ) : null}
          </label>

          <label className="form-field full-width">
            <span>Description</span>
            <textarea
              name="description"
              rows="4"
              placeholder="Task haqida qisqa izoh yozing"
              value={values.description}
              disabled={isBusy}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {touched.description && errors.description ? (
              <small className="field-error">{errors.description}</small>
            ) : null}
          </label>

          <label className="form-field">
            <span>Status</span>
            <select
              name="status"
              value={values.status}
              disabled={isBusy}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              {STATUS_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="form-field">
            <span>Assign to user</span>
            <select
              name="assigneeId"
              value={values.assigneeId}
              disabled={isBusy}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              <option value="">Unassigned</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))}
            </select>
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
              {isBusy ? 'Saving...' : task ? 'Save task' : 'Add task'}
            </button>
          </div>
        </form>
      )}
    </Formik>
  );
}

export default TaskForm;
