class TEEProcessor:

    def process_resume(self, text):

        print(
            "[TEE] Processing Resume Inside Secure Environment"
        )

        return text


tee = TEEProcessor()