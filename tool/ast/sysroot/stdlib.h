#ifndef STUB_STDLIB_H
#define STUB_STDLIB_H
#define EXIT_SUCCESS 0
#define EXIT_FAILURE 1
#define RAND_MAX 0x7fffffff
typedef struct { int quot; int rem; } div_t;
extern void *malloc(unsigned long);
extern void *calloc(unsigned long, unsigned long);
extern void *realloc(void *, unsigned long);
extern void free(void *);
extern void exit(int);
extern void abort(void);
extern int abs(int);
extern long labs(long);
extern int atoi(const char *);
extern long atol(const char *);
extern double atof(const char *);
extern int rand(void);
extern void srand(unsigned int);
extern char *getenv(const char *);
extern int system(const char *);
extern int div(int, int);
extern void qsort(void *, unsigned long, unsigned long, int (*)(const void *, const void *));
extern void *bsearch(const void *, const void *, unsigned long, unsigned long, int (*)(const void *, const void *));
#endif
