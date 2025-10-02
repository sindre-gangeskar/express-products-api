import express from 'express';
import cookieParser from 'cookie-parser';
import logger from 'morgan';
import path, { dirname } from 'path';
import indexRouter from '@/routes/index';
import apiRouter from '@/routes/api';
import { pathToFileURL } from 'url';
import errorHandler from './middleware/errorHandler';

const app = express();

const __filename = pathToFileURL(import.meta.url).href;
const __dirname = dirname(__filename);

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/api', apiRouter);
app.use(errorHandler);

export default app;