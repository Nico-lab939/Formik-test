import { Field, Formik, Form, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import './App.css'

let EsquemaValidacion = Yup.object().shape({
  nombre: Yup.string()
    .min(2, 'El nombre es muy corto')
    .required('El nombre es obligatorio'),
  email: Yup.string()
    .email('Email no válido')
    .required('El email es obligatorio'),
  telefono: Yup.string()
    .min(10, 'El teléfono debe tener al menos 10 caracteres')
    .required('El teléfono es obligatorio'),
  servicio: Yup.string()
    .required('Debe seleccionar un servicio'),
  mensaje: Yup.string()
    .min(10, 'El mensaje debe tener al menos 10 caracteres')
    .required('El mensaje es obligatorio')
})

function App() {

  return (
    <>
      <div className="form-container">
        <h1>Formulario de Contacto</h1>
        <Formik
          initialValues={{ nombre: '', email: '', telefono: '', servicio: '', mensaje: '' }}
          validationSchema={EsquemaValidacion}
          onSubmit={(values, { resetForm }) => {
            console.log('Datos', values)
            alert('Formulario enviado correctamente!')
            resetForm()
          }}
        >
          {({ isSubmitting }) => (
            <Form className="form">
              <div className="form-group">
                <label htmlFor="nombre">Nombre</label>
                <Field type="text" name="nombre" id="nombre" className="form-input" />
                <ErrorMessage name='nombre' component="p" className="error-message" />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <Field type="email" name="email" id="email" className="form-input" />
                <ErrorMessage name='email' component="p" className="error-message" />
              </div>

              <div className="form-group">
                <label htmlFor="telefono">Teléfono</label>
                <Field type="tel" name="telefono" id="telefono" className="form-input" />
                <ErrorMessage name='telefono' component="p" className="error-message" />
              </div>

              <div className="form-group">
                <label htmlFor="servicio">Servicio</label>
                <Field as="select" name="servicio" id="servicio" className="form-select">
                  <option value="">Seleccione un servicio</option>
                  <option value="diseño-web">Diseño Web</option>
                  <option value="desarrollo-backend">Desarrollo Backend</option>
                  <option value="consultoria-tecnica">Consultoría Técnica</option>
                </Field>
                <ErrorMessage name='servicio' component="p" className="error-message" />
              </div>

              <div className="form-group">
                <label htmlFor="mensaje">Mensaje</label>
                <Field as="textarea" name="mensaje" id="mensaje" className="form-textarea" rows="5" />
                <ErrorMessage name='mensaje' component="p" className="error-message" />
              </div>

              <button type='submit' className="submit-button" disabled={isSubmitting}>
                {isSubmitting ? 'Enviando...' : 'Enviar'}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </>
  )
}

export default App
