import {useState} from 'react';

export default function Accordion() {
  const [isOpen, setIsOpen] = useState([false,false,false]);
  return (
    <div className='accordion-container'>
      <div>
        <div>
          HTML{' '}
          <button onClick={()=>setIsOpen((prev)=>prev.map((item, i)=> i===0?!item:item))}>
          <span
            aria-hidden={true}
            className={`accordion-icon ${isOpen[0] ? 'accordion-icon--rotated':''}`}
          />
          </button>
        </div>
        {isOpen[0] && (
            <div>
              The HyperText Markup Language or HTML is the
              standard markup language for documents designed to
              be displayed in a web browser.
            </div>
        )}
      </div>
      <div>
        <div>
          CSS{' '}
          <button onClick={()=>setIsOpen((prev)=>prev.map((item,i)=> i===1?!item:item))}>
          <span
            aria-hidden={true}
            className={`accordion-icon ${isOpen[1] ? 'accordion-icon--rotated':''}`}
          />
          </button>
        </div>
        {isOpen[1] && (
          <div>
            Cascading Style Sheets is a style sheet language
            used for describing the presentation of a document
            written in a markup language such as HTML or XML.
          </div>
        )}
      </div>
      <div>
        <div>
          JavaScript{' '}
          <button onClick={()=>setIsOpen((prev)=> prev.map((item,i)=> i===2?!item:item))}>
          <span
            aria-hidden={true}
            className={`accordion-icon ${isOpen[2] ? 'accordion-icon--rotated':''}`}
          />
          </button>
        </div>
        {isOpen[2] && (
          <div>
            JavaScript, often abbreviated as JS, is a
            programming language that is one of the core
            technologies of the World Wide Web, alongside HTML
            and CSS.
          </div>
        )}
      </div>
    </div>
  );
}
