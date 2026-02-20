import mongoose from 'mongoose';
import Profile from './models/Profile.js';
import dotenv from 'dotenv';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/taskallocation';

const seedProfiles = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing profiles
    await Profile.deleteMany({});
    console.log('🗑️  Cleared existing profiles');

    // Comprehensive developer profiles covering various IT niches
    const profiles = [
      // Frontend Developers
      {
        name: 'John Smith',
        email: 'john.smith@example.com',
        skills: 'React, Node.js, MongoDB, TypeScript, AWS',
        experience: '5 years in full-stack development, specialized in MERN stack',
        availability: true
      },
      {
        name: 'Michael Chen',
        email: 'michael.chen@example.com',
        skills: 'React, Vue.js, Angular, JavaScript, CSS3, Tailwind',
        experience: '6 years in frontend development, built 50+ web applications',
        availability: true
      },
      {
        name: 'Jessica Martinez',
        email: 'jessica.martinez@example.com',
        skills: 'Vue.js, Nuxt.js, JavaScript, SCSS, Webpack, Jest',
        experience: '4 years in Vue.js ecosystem development',
        availability: true
      },
      {
        name: 'David Kim',
        email: 'david.kim@example.com',
        skills: 'Angular, TypeScript, RxJS, NgRx, Ionic',
        experience: '5 years in enterprise Angular development',
        availability: false
      },
      {
        name: 'Amanda White',
        email: 'amanda.white@example.com',
        skills: 'HTML5, CSS3, JavaScript, jQuery, Bootstrap, WordPress',
        experience: '7 years in traditional web development and WordPress',
        availability: true
      },
      {
        name: 'Ryan Thompson',
        email: 'ryan.thompson@example.com',
        skills: 'React, Next.js, Redux, Framer Motion, GraphQL',
        experience: '3 years in modern React development with animation expertise',
        availability: true
      },

      // Backend Developers
      {
        name: 'Sarah Johnson',
        email: 'sarah.j@example.com',
        skills: 'Python, Django, PostgreSQL, Docker, Kubernetes',
        experience: '4 years in backend development and DevOps',
        availability: true
      },
      {
        name: 'Emily Davis',
        email: 'emily.davis@example.com',
        skills: 'Node.js, Express, MongoDB, GraphQL, REST APIs',
        experience: '3 years in backend API development',
        availability: true
      },
      {
        name: 'David Wilson',
        email: 'david.wilson@example.com',
        skills: 'Java, Spring Boot, Microservices, AWS, Docker',
        experience: '7 years in enterprise Java development',
        availability: true
      },
      {
        name: 'James Rodriguez',
        email: 'james.rodriguez@example.com',
        skills: 'Python, FastAPI, PostgreSQL, Redis, Celery',
        experience: '4 years in high-performance backend systems',
        availability: true
      },
      {
        name: 'Sophie Turner',
        email: 'sophie.turner@example.com',
        skills: 'Go, Gin, PostgreSQL, gRPC, Microservices',
        experience: '3 years in Go backend development',
        availability: true
      },
      {
        name: 'Marcus Lee',
        email: 'marcus.lee@example.com',
        skills: 'C#, .NET Core, Entity Framework, Azure, SQL Server',
        experience: '8 years in Microsoft stack development',
        availability: false
      },
      {
        name: 'Priya Patel',
        email: 'priya.patel@example.com',
        skills: 'PHP, Laravel, MySQL, Redis, Nginx',
        experience: '6 years in PHP web application development',
        availability: true
      },
      {
        name: 'Ahmed Hassan',
        email: 'ahmed.hassan@example.com',
        skills: 'Ruby, Ruby on Rails, PostgreSQL, Sidekiq, Heroku',
        experience: '5 years in Ruby on Rails development',
        availability: true
      },

      // Mobile Developers
      {
        name: 'Lisa Anderson',
        email: 'lisa.anderson@example.com',
        skills: 'React Native, JavaScript, iOS, Android, Firebase',
        experience: '4 years in cross-platform mobile development',
        availability: true
      },
      {
        name: 'Kevin Brown',
        email: 'kevin.brown@example.com',
        skills: 'Swift, SwiftUI, iOS, Objective-C, Firebase, Core Data',
        experience: '5 years in native iOS development',
        availability: true
      },
      {
        name: 'Rachel Green',
        email: 'rachel.green@example.com',
        skills: 'Kotlin, Android, Jetpack Compose, Room, Retrofit',
        experience: '4 years in native Android development',
        availability: true
      },
      {
        name: 'Daniel Park',
        email: 'daniel.park@example.com',
        skills: 'Flutter, Dart, Firebase, iOS, Android, BLoC',
        experience: '3 years in Flutter mobile development',
        availability: true
      },

      // DevOps & Cloud Engineers
      {
        name: 'Christopher Martinez',
        email: 'chris.martinez@example.com',
        skills: 'AWS, Docker, Kubernetes, Terraform, CI/CD, Ansible',
        experience: '6 years in cloud infrastructure and DevOps',
        availability: true
      },
      {
        name: 'Laura Sanchez',
        email: 'laura.sanchez@example.com',
        skills: 'Azure, Docker, Kubernetes, Helm, ArgoCD, Prometheus',
        experience: '5 years in Azure cloud and Kubernetes orchestration',
        availability: true
      },
      {
        name: 'Nathan Cooper',
        email: 'nathan.cooper@example.com',
        skills: 'GCP, Docker, Kubernetes, Cloud Functions, BigQuery',
        experience: '4 years in Google Cloud Platform',
        availability: true
      },
      {
        name: 'Olivia Wright',
        email: 'olivia.wright@example.com',
        skills: 'Jenkins, GitLab CI, Docker, Kubernetes, Linux, Shell Scripting',
        experience: '7 years in CI/CD pipeline engineering',
        availability: false
      },

      // Data Science & Machine Learning
      {
        name: 'Robert Taylor',
        email: 'robert.taylor@example.com',
        skills: 'Python, Machine Learning, TensorFlow, PyTorch, AWS, SQL',
        experience: '5 years in AI and data science',
        availability: true
      },
      {
        name: 'Michelle Zhang',
        email: 'michelle.zhang@example.com',
        skills: 'Python, Pandas, NumPy, Scikit-learn, Data Visualization',
        experience: '4 years in data analysis and visualization',
        availability: true
      },
      {
        name: 'Andrew Foster',
        email: 'andrew.foster@example.com',
        skills: 'Python, NLP, spaCy, Transformers, BERT, GPT, AWS Lambda',
        experience: '3 years in natural language processing',
        availability: true
      },
      {
        name: 'Samantha Reed',
        email: 'samantha.reed@example.com',
        skills: 'R, Python, SQL, Tableau, Power BI, Statistics',
        experience: '6 years in business intelligence and analytics',
        availability: true
      },

      // Database Specialists
      {
        name: 'Thomas Anderson',
        email: 'thomas.anderson@example.com',
        skills: 'PostgreSQL, MySQL, MongoDB, Redis, Database Design',
        experience: '8 years in database administration and optimization',
        availability: true
      },
      {
        name: 'Victoria Price',
        email: 'victoria.price@example.com',
        skills: 'Oracle, PL/SQL, SQL Server, Database Tuning, AWS RDS',
        experience: '10 years in enterprise database management',
        availability: false
      },
      {
        name: 'William Scott',
        email: 'william.scott@example.com',
        skills: 'Elasticsearch, Logstash, Kibana, Redis, Cassandra',
        experience: '5 years in NoSQL and search engines',
        availability: true
      },

      // Cybersecurity
      {
        name: 'Benjamin Carter',
        email: 'benjamin.carter@example.com',
        skills: 'Penetration Testing, Security Audits, OWASP, Python, Kali Linux',
        experience: '6 years in cybersecurity and ethical hacking',
        availability: true
      },
      {
        name: 'Nicole Adams',
        email: 'nicole.adams@example.com',
        skills: 'Network Security, Firewalls, VPN, SIEM, Threat Analysis',
        experience: '5 years in network security operations',
        availability: true
      },

      // QA & Testing
      {
        name: 'Elizabeth Hill',
        email: 'elizabeth.hill@example.com',
        skills: 'Selenium, Cypress, Jest, Appium, TestNG, CI/CD',
        experience: '5 years in automated testing',
        availability: true
      },
      {
        name: 'George Mitchell',
        email: 'george.mitchell@example.com',
        skills: 'Manual Testing, Test Planning, Bug Tracking, JIRA, API Testing',
        experience: '4 years in quality assurance',
        availability: true
      },

      // DevOps & SRE
      {
        name: 'Charlotte Collins',
        email: 'charlotte.collins@example.com',
        skills: 'Linux, Bash, Python, Monitoring, Alerting, SRE Best Practices',
        experience: '6 years in site reliability engineering',
        availability: true
      },

      // Blockchain & Web3
      {
        name: 'Joshua Edwards',
        email: 'joshua.edwards@example.com',
        skills: 'Solidity, Ethereum, Web3.js, Smart Contracts, IPFS',
        experience: '3 years in blockchain development',
        availability: true
      },

      // UI/UX Design
      {
        name: 'Ashley Stewart',
        email: 'ashley.stewart@example.com',
        skills: 'Figma, Adobe XD, Sketch, Prototyping, User Research',
        experience: '5 years in UI/UX design',
        availability: true
      },
      {
        name: 'Matthew Morris',
        email: 'matthew.morris@example.com',
        skills: 'HTML, CSS, JavaScript, Design Systems, Accessibility',
        experience: '4 years in design engineering',
        availability: true
      },

      // Game Development
      {
        name: 'Stephanie Rogers',
        email: 'stephanie.rogers@example.com',
        skills: 'Unity, C#, 3D Modeling, Game Physics, Multiplayer Networking',
        experience: '4 years in Unity game development',
        availability: true
      },
      {
        name: 'Brandon Reed',
        email: 'brandon.reed@example.com',
        skills: 'Unreal Engine, C++, Blueprint, 3D Graphics, Game Design',
        experience: '5 years in Unreal Engine development',
        availability: true
      },

      // IoT & Embedded Systems
      {
        name: 'Diana Cook',
        email: 'diana.cook@example.com',
        skills: 'C, C++, Arduino, Raspberry Pi, MQTT, IoT Protocols',
        experience: '6 years in embedded systems and IoT',
        availability: true
      },

      // Data Engineering
      {
        name: 'Eric Morgan',
        email: 'eric.morgan@example.com',
        skills: 'Apache Spark, Hadoop, Kafka, Airflow, Python, ETL Pipelines',
        experience: '5 years in data engineering',
        availability: true
      },

      // Full Stack Specialists
      {
        name: 'Jennifer Brown',
        email: 'jennifer.brown@example.com',
        skills: 'PHP, Laravel, MySQL, JavaScript, jQuery, Vue.js',
        experience: '6 years in full-stack web development',
        availability: true
      },
      {
        name: 'Daniel Peterson',
        email: 'daniel.peterson@example.com',
        skills: 'MERN Stack, GraphQL, Docker, AWS, CI/CD',
        experience: '4 years in modern full-stack development',
        availability: true
      }
    ];

    await Profile.insertMany(profiles);
    console.log(`✅ Seeded ${profiles.length} developer profiles`);
    console.log('');
    console.log('Profiles by Category:');
    console.log('─────────────────────────────────────────────────');
    console.log(`Frontend Developers: 6`);
    console.log(`Backend Developers: 8`);
    console.log(`Mobile Developers: 4`);
    console.log(`DevOps & Cloud: 4`);
    console.log(`Data Science & ML: 4`);
    console.log(`Database Specialists: 3`);
    console.log(`Cybersecurity: 2`);
    console.log(`QA & Testing: 2`);
    console.log(`SRE: 1`);
    console.log(`Blockchain/Web3: 1`);
    console.log(`UI/UX Design: 2`);
    console.log(`Game Development: 2`);
    console.log(`IoT & Embedded: 1`);
    console.log(`Data Engineering: 1`);
    console.log(`Full Stack Specialists: 2`);
    console.log('─────────────────────────────────────────────────');
    console.log(`Total: ${profiles.length} profiles`);

    await mongoose.connection.close();
    console.log('✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedProfiles();