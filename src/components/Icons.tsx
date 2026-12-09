import {
  siAngular, siDocker, siExpress, siFastapi, siFlask, siGit, siGithub, siGithubactions,
  siHuggingface, siJavascript, siJsonwebtokens, siLangchain, siLinux, siMongodb, siMysql,
  siNodedotjs, siNumpy, siOpencv, siOpenjdk, siPandas, siPostgresql, siPostman, siPython,
  siPytorch, siReact, siScikitlearn, siSpringboot, siStreamlit, siTensorflow, siTypescript,
  siUltralytics,
} from 'simple-icons'

interface IconProps {
  size?: number
  className?: string
}

function PathIcon({ d, size = 16, className }: IconProps & { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={d} />
    </svg>
  )
}

export function GithubIcon(props: IconProps) {
  return <PathIcon d={siGithub.path} {...props} />
}

const LINKEDIN_PATH =
  'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z'

export function LinkedinIcon(props: IconProps) {
  return <PathIcon d={LINKEDIN_PATH} {...props} />
}

/** Technology name to brand glyph. Names without a glyph simply render no icon. */
const TECH_PATHS: Record<string, string> = {
  Python: siPython.path,
  Java: siOpenjdk.path,
  JavaScript: siJavascript.path,
  TypeScript: siTypescript.path,
  Pandas: siPandas.path,
  NumPy: siNumpy.path,
  'Scikit-learn': siScikitlearn.path,
  PyTorch: siPytorch.path,
  TensorFlow: siTensorflow.path,
  'Hugging Face': siHuggingface.path,
  Transformers: siHuggingface.path,
  'Hugging Face Transformers': siHuggingface.path,
  LangChain: siLangchain.path,
  YOLO: siUltralytics.path,
  Ultralytics: siUltralytics.path,
  OpenCV: siOpencv.path,
  'React.js': siReact.path,
  React: siReact.path,
  Angular: siAngular.path,
  'Node.js': siNodedotjs.path,
  'Express.js': siExpress.path,
  'Spring Boot': siSpringboot.path,
  FastAPI: siFastapi.path,
  Flask: siFlask.path,
  Streamlit: siStreamlit.path,
  'JWT Authentication': siJsonwebtokens.path,
  JWT: siJsonwebtokens.path,
  MySQL: siMysql.path,
  PostgreSQL: siPostgresql.path,
  MongoDB: siMongodb.path,
  Git: siGit.path,
  GitHub: siGithub.path,
  Docker: siDocker.path,
  Linux: siLinux.path,
  'API Testing': siPostman.path,
  'CI/CD fundamentals': siGithubactions.path,
  'GitHub Actions': siGithubactions.path,
  Mongoose: siMongodb.path,
}

export function TechIcon({ name, size = 14, className }: IconProps & { name: string }) {
  const d = TECH_PATHS[name]
  if (!d) return null
  return <PathIcon d={d} size={size} className={className} />
}
