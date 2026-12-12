#ifndef STUB_STDIO_H
#define STUB_STDIO_H
typedef struct _iobuf FILE;
extern FILE *fopen(const char *, const char *);
extern int fclose(FILE *);
extern int fprintf(FILE *, const char *, ...);
extern int printf(const char *, ...);
extern int sprintf(char *, const char *, ...);
extern int snprintf(char *, unsigned long, const char *, ...);
extern size_t fread(void *, size_t, size_t, FILE *);
extern size_t fwrite(const void *, size_t, size_t, FILE *);
extern int fseek(FILE *, long, int);
extern long ftell(FILE *);
extern int fflush(FILE *);
extern int feof(FILE *);
extern int ferror(FILE *);
extern int remove(const char *);
extern int rename(const char *, const char *);
extern char *fgets(char *, int, FILE *);
extern int fputs(const char *, FILE *);
extern int fputc(int, FILE *);
extern int fgetc(FILE *);
extern int ungetc(int, FILE *);
extern void rewind(FILE *);
#endif
